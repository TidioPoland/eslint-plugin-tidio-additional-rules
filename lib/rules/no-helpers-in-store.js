'use strict';

module.exports = {
  meta: {
    docs: {
      description: "store directory shouldn't use shared helpers",
    },
    schema: [],
    messages: {
      noHelpers: "Nothing from 'helpers/...' should be imported in 'store'",
    },
  },

  create(context) {
    const fileName = context.filename;
    if (fileName.includes('.test.') || !fileName.includes('/store/')) {
      return {};
    }
    return {
      ImportDeclaration(node) {
        const pathSplit = (node.source.value || '').split('/');
        if (pathSplit[0] === 'helpers') {
          context.report({ node, messageId: 'noHelpers' });
        }
      },
    };
  },
};
