'use strict';

const DEFAULT_ALLOWED_FILE_PATTERNS = ['utils/date.ts', 'utils/date.test.ts'];

function isDateFnsModule(source) {
  return (
    source === 'date-fns' ||
    source.indexOf('date-fns/') === 0 ||
    source === '@date-fns' ||
    source.indexOf('@date-fns/') === 0
  );
}

module.exports = {
  meta: {
    docs: {
      description: 'Disallow importing from date-fns outside of utils/date',
    },
    schema: [
      {
        type: 'object',
        properties: {
          allowedFilePatterns: {
            type: 'array',
            items: { type: 'string' },
          },
        },
        additionalProperties: false,
      },
    ],
    messages: {
      useUtilsDate:
        "Import date helpers from 'utils/date' instead of 'date-fns'. If the helper you need is missing, re-export it from utils/date first.",
    },
  },

  create(context) {
    const options = context.options[0] || {};
    const allowedFilePatterns =
      options.allowedFilePatterns || DEFAULT_ALLOWED_FILE_PATTERNS;
    const filename = context.filename.split('\\').join('/');

    if (
      allowedFilePatterns.some((pattern) => filename.indexOf(pattern) !== -1)
    ) {
      return {};
    }

    function report(node, source) {
      if (typeof source !== 'string' || !isDateFnsModule(source)) {
        return;
      }

      context.report({ node, messageId: 'useUtilsDate' });
    }

    function checkModuleDeclaration(node) {
      if (node.source) {
        report(node, node.source.value);
      }
    }

    return {
      ImportDeclaration: checkModuleDeclaration,
      ExportNamedDeclaration: checkModuleDeclaration,
      ExportAllDeclaration: checkModuleDeclaration,

      ImportExpression(node) {
        if (node.source && node.source.type === 'Literal') {
          report(node, node.source.value);
        }
      },

      CallExpression(node) {
        if (
          node.callee.type !== 'Identifier' ||
          node.callee.name !== 'require' ||
          node.arguments.length === 0 ||
          node.arguments[0].type !== 'Literal'
        ) {
          return;
        }

        report(node, node.arguments[0].value);
      },
    };
  },
};
