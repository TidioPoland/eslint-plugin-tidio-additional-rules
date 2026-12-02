'use strict';

module.exports = {
  meta: {
    docs: {
      description:
        'utils/lang, store/lang should not be imported in webApp/mobileApp',
    },
    schema: [
      {
        modules: {
          type: 'array',
          items: {
            type: 'string',
          },
          required: true,
        },
      },
    ],
    messages: {
      useOwnLang:
        "trans in {{ module }} should always be imported from 'lang' instead of from '{{ source }}'",
    },
  },

  create(context) {
    const { modules } = context.options[0] || { modules: [] };
    const fileName = context.filename;
    const matchModuleInFilename = modules.find((module) =>
      new RegExp(`/${module}/`).test(fileName),
    );
    if (fileName.includes('.test.') || !matchModuleInFilename) {
      return {};
    }

    return {
      ImportDeclaration(node) {
        if (
          node.source.value.endsWith('/lang') &&
          !node.source.value.endsWith('./lang')
        ) {
          context.report({
            node,
            messageId: 'useOwnLang',
            data: { module: matchModuleInFilename, source: node.source.value },
          });
        }
      },
    };
  },
};
