'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'Track import should have an absolute import',
    },
    schema: [],
    messages: {
      absoluteImport: 'track module import should be absolute',
    },
  },

  create(context) {
    if (context.filename.includes('.test.')) {
      return {};
    }

    return {
      ImportDeclaration(node) {
        const pathSplit = (node.source.value || '').split('/');
        if (
          pathSplit.length === 2 &&
          pathSplit[0] === '.' &&
          pathSplit[1] === 'track'
        ) {
          return;
        }
        const lastElement = pathSplit[pathSplit.length - 1];
        const nearlyLastElement = pathSplit[pathSplit.length - 2];
        if (
          pathSplit.length > 1 &&
          (nearlyLastElement === '..' || nearlyLastElement === 'models') &&
          lastElement === 'track'
        ) {
          context.report({
            node,
            messageId: 'absoluteImport',
          });
        }
      },
    };
  },
};
