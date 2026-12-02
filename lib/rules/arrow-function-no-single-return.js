'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'Disallow single return in arrow function',
    },
    schema: [],
    messages: {
      singleReturn: 'Unexpected single return in arrow function body',
    },
  },

  create(context) {
    if (context.filename.includes('.test.')) {
      return {};
    }
    return {
      ArrowFunctionExpression(node) {
        const block = node.body;
        if (
          block &&
          block.type === 'BlockStatement' &&
          Array.isArray(block.body) &&
          block.body.length === 1 &&
          block.body[0].type === 'ReturnStatement'
        ) {
          context.report({
            node,
            messageId: 'singleReturn',
          });
        }
      },
    };
  },
};
