'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'Disallow if body without braces',
    },
    schema: [],
    messages: {
      missingBraces: 'Missing braces after if statement, got {{e}}',
    },
  },

  create(context) {
    if (context.filename.includes('.test.')) {
      return {};
    }
    return {
      IfStatement(node) {
        if (node.consequent.type !== 'BlockStatement') {
          context.report({
            node,
            messageId: 'missingBraces',
            data: { e: node.consequent.type },
          });
        }
      },
    };
  },
};
