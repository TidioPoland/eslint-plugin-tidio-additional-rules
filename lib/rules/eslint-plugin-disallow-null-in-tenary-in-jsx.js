'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'Disallow tenary with null',
    },
    schema: [],
    messages: {
      unnecessaryNull:
        'Unnecessary null used in tenary expression. Use {variable && something} instead of {variable ? null : something}',
    },
  },

  create(context) {
    if (context.filename.includes('.test.')) {
      return {};
    }

    return {
      JSXExpressionContainer(node) {
        if (
          !node.expression ||
          node.expression.type !== 'ConditionalExpression'
        ) {
          return;
        }
        if (!node.parent || node.parent.type !== 'JSXElement') {
          return;
        }
        const leftSide = node.expression.consequent;
        const rightSide = node.expression.alternate;
        if (
          (leftSide &&
            leftSide.type === 'Literal' &&
            leftSide.value === null) ||
          (rightSide &&
            rightSide.type === 'Literal' &&
            rightSide.value === null)
        ) {
          context.report({
            node,
            messageId: 'unnecessaryNull',
          });
        }
      },
    };
  },
};
