'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'Prevent using return;',
    },
    schema: [],
    messages: {
      explicitReturn: 'Prefer using explicit return instead of return;',
    },
  },

  create(context) {
    return {
      ReturnStatement(node) {
        if (node.argument === null) {
          context.report({ node, messageId: 'explicitReturn' });
        }
      },
    };
  },
};
