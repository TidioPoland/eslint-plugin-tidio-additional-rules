'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'it is forbidden to relatively import from store',
    },
    schema: [],
    messages: {
      relativeStoreImport:
        'Relative imports from store are not allowed. Use absolute import instead.',
    },
  },

  create(context) {
    if (context.filename.includes('.test.')) {
      return {};
    }

    return {
      ImportDeclaration(node) {
        const pathSplit = (node.source.value || '').split('/');
        const hasRelativeStoreImport =
          pathSplit[0] !== 'store' && pathSplit.includes('store');

        if (hasRelativeStoreImport) {
          context.report({
            node,
            messageId: 'relativeStoreImport',
          });
        }
      },
    };
  },
};
