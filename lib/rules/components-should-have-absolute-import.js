'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'Components import should have an absolute import',
    },
    schema: [],
    messages: {
      absoluteImport: 'components module import should be absolute',
    },
  },

  create(context) {
    if (context.filename.includes('.test.')) {
      return {};
    }

    return {
      ImportDeclaration(node) {
        const importText = node.source.value || '';

        const pathSplit = importText.split('/');
        if (
          pathSplit.length === 2 &&
          pathSplit[0] === '.' &&
          pathSplit[1] === 'components'
        ) {
          return;
        }
        if (pathSplit[0] === 'components') {
          return;
        }

        const hasSharedImport = pathSplit.find(
          (element, index) =>
            element === 'shared' && pathSplit[index + 1] === 'components',
        );
        if (hasSharedImport) {
          context.report({
            node,
            messageId: 'absoluteImport',
          });
        }
      },
    };
  },
};
