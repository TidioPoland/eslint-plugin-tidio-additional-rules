'use strict';

const ACTIONS_FILE = /actions(ts){0,1}\.(ts|js)$/i;

module.exports = {
  meta: {
    docs: {
      description:
        'Prefer function declaration instead of variable declaration when defining action creator.',
    },
    schema: [],
    messages: {
      preferFunctionDeclaration:
        'Prefer function declaration instead of variable declaration when defining action creator.',
    },
  },

  create(context) {
    const filename = context.filename;
    if (filename.includes('.test.') || !ACTIONS_FILE.test(filename)) {
      return {};
    }
    return {
      ExportNamedDeclaration(node) {
        const { declaration } = node;
        if (
          declaration &&
          declaration.type === 'VariableDeclaration' &&
          declaration.declarations &&
          declaration.declarations[0] &&
          declaration.declarations[0].init &&
          declaration.declarations[0].init.type === 'ArrowFunctionExpression'
        ) {
          context.report({
            node,
            messageId: 'preferFunctionDeclaration',
          });
        }
      },
    };
  },
};
