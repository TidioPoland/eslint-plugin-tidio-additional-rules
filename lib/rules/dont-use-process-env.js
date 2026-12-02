'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'process.env.XXX should not be used',
    },
    schema: [],
    messages: {
      useGetEnv:
        "Do not use process.env.{{ envName }}. Use getEnv('{{ envName }}') instead.",
    },
  },

  create(context) {
    if (
      context.filename.includes('.test.') ||
      context.filename.includes('webpack')
    ) {
      return {};
    }

    return {
      MemberExpression(node) {
        if (
          node.object &&
          node.object.name === 'process' &&
          node.property &&
          node.property.name === 'env' &&
          node.parent &&
          node.parent.property &&
          typeof node.parent.property.name === 'string'
        ) {
          context.report({
            node,
            messageId: 'useGetEnv',
            data: { envName: node.parent.property.name },
          });
        }
      },
    };
  },
};
