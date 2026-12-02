'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'Disallow single sign variable in arrow expressions',
    },
    schema: [],
    messages: {
      singleSignParameter:
        'Unexpected non-descriptive parameter received in arrow function expression - "{{ e }}"',
    },
  },

  create(context) {
    if (context.filename.includes('.test.')) {
      return {};
    }
    return {
      ArrowFunctionExpression(node) {
        node.params.forEach((param) => {
          if (param.type === 'Identifier' && param.name.length === 1) {
            context.report({
              node,
              messageId: 'singleSignParameter',
              data: { e: param.name.trim() },
            });
          }
        });
      },
    };
  },
};
