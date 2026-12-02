'use strict';

module.exports = {
  meta: {
    docs: {
      description:
        'Disallow using variables in error class message constructor.',
    },
    schema: [],
    messages: {
      noVariables: "Variables shouldn't be used in error message.",
    },
  },

  create(context) {
    if (context.filename.includes('.test.')) {
      return {};
    }

    return {
      NewExpression(node) {
        const isErrorDeclaration =
          node.callee.name && node.callee.name.includes('Error');

        if (!isErrorDeclaration || node.arguments.length === 0) {
          return;
        }

        if (node.arguments[0].type !== 'Literal') {
          context.report({
            node,
            messageId: 'noVariables',
          });
        }
      },
    };
  },
};
