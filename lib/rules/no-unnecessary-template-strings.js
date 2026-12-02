'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'Disallow using string templates for simple strings',
    },
    schema: [],
    messages: {
      simpleString: 'Simple string should not be in string template',
    },
  },

  create(context) {
    if (context.filename.includes('.test.')) {
      return {};
    }
    return {
      TemplateLiteral(node) {
        if (node.expressions.length > 0) {
          return;
        }
        const lastQuasi = node.quasis[node.quasis.length - 1];
        const isMultiline = lastQuasi.value.raw.indexOf('\n') > -1;
        if (!isMultiline) {
          context.report({
            node,
            messageId: 'simpleString',
          });
        }
      },
    };
  },
};
