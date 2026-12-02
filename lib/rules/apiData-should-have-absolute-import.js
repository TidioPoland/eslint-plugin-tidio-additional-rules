'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'apiData import should have an absolute import',
    },
    schema: [],
    messages: {
      absoluteImport: 'apiData module import should be absolute',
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
          pathSplit[1] === 'apiData'
        ) {
          return;
        }
        const lastElement = pathSplit[pathSplit.length - 1];
        const nearlyLastElement = pathSplit[pathSplit.length - 2];
        if (
          pathSplit.length > 1 &&
          (nearlyLastElement === '..' || nearlyLastElement === 'models') &&
          lastElement === 'apiData'
        ) {
          context.report({ node, messageId: 'absoluteImport' });
        }
      },
    };
  },
};
