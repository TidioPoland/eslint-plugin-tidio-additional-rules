'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'Trans argument should always be string',
    },
    schema: {
      characterLimit: {
        type: 'number',
        required: false,
      },
    },
    messages: {
      stringArgument: 'Argument of trans should be string. Got {{ type }}.',
    },
  },

  create(context) {
    if (context.filename.includes('.test.')) {
      return {};
    }

    return {
      CallExpression(node) {
        if (!node || !node.callee || node.callee.name !== 'trans') {
          return;
        }

        if (node.arguments[0].type.toLowerCase() !== 'literal') {
          context.report({
            node,
            messageId: 'stringArgument',
            data: { type: node.arguments[0].type },
          });
        }
      },
    };
  },
};
