'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'it is forbidden to use trans in tests',
    },
    schema: [],
    messages: {
      noTrans: 'Do not use trans in tests. Put the text directly.',
    },
  },

  create(context) {
    const fileName = context.filename;
    if (
      !fileName.includes('.test.') ||
      fileName.includes('lang/index.test.jsx')
    ) {
      return {};
    }
    return {
      CallExpression(node) {
        if (node.callee.name === 'trans') {
          context.report({ node, messageId: 'noTrans' });
        }
      },
    };
  },
};
