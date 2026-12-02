'use strict';

const CONSTANT_NAME_CHARACTER = /[A-Z0-9_-]/;

module.exports = {
  meta: {
    docs: {
      description: 'Disallow keycodes without constants',
    },
    schema: [],
    messages: {
      lowercaseConstant:
        'Unexpected key code usage without a constant variable written in uppercase ({{ e }})',
      missingConstant:
        'Unexpected key code usage without a constant variable ({{ e }})',
    },
  },

  create(context) {
    if (context.filename.includes('.test.')) {
      return {};
    }
    return {
      BinaryExpression(node) {
        if (
          node.left.type !== 'MemberExpression' ||
          node.left.object.type !== 'Identifier' ||
          node.left.property.type !== 'Identifier' ||
          (node.left.property.name !== 'which' &&
            node.left.property.name !== 'keyCode')
        ) {
          return;
        }
        if (node.right.type === 'Identifier') {
          if (!CONSTANT_NAME_CHARACTER.test(node.right.name)) {
            context.report({
              node,
              messageId: 'lowercaseConstant',
              data: { e: node.right.name },
            });
          }
        } else if (node.right.type === 'Literal') {
          context.report({
            node,
            messageId: 'missingConstant',
            data: { e: node.right.value },
          });
        }
      },
    };
  },
};
