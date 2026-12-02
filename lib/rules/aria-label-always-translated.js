'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'Disallow non-translated aria-labels',
    },
    schema: [],
    messages: {
      literal: '{{ name }} should always be translated. Got "{{ value }}"',
      functionCall:
        '{{ name }} should always be translated. Got a function "{{ callee }}" call in string template. Please use trans directly.',
      variable:
        '{{ name }} should always be translated. Got a variable "{{ variable }}" call in string template. Please use trans directly.',
      untranslatedString:
        '{{ name }} should always be translated. Got an untranslated "{{ text }}" string in string template. Please use trans.',
    },
  },

  create(context) {
    if (context.filename.includes('.test.')) {
      return {};
    }

    return {
      JSXAttribute(node) {
        const name = node.name.name;
        if (name !== 'aria-label' && name !== 'ariaLabel') {
          return;
        }
        if (node.value.type.toLowerCase() === 'literal') {
          context.report({
            node,
            messageId: 'literal',
            data: { name, value: node.value.value },
          });
        } else if (
          node.value.type.toLowerCase() === 'jsxexpressioncontainer' &&
          node.value.expression.type.toLowerCase() === 'templateliteral'
        ) {
          for (const expression of node.value.expression.expressions) {
            if (
              expression.type.toLowerCase() === 'callexpression' &&
              expression.callee.type.toLowerCase() === 'identifier' &&
              expression.callee.name !== 'trans'
            ) {
              context.report({
                node,
                messageId: 'functionCall',
                data: { name, callee: expression.callee.name },
              });
              return;
            }
            if (expression.type.toLowerCase() === 'identifier') {
              context.report({
                node,
                messageId: 'variable',
                data: { name, variable: expression.name },
              });
              return;
            }
          }
          for (const quasi of node.value.expression.quasis) {
            if (quasi.value.raw.match(/[a-zA-Z]/gi)) {
              context.report({
                node,
                messageId: 'untranslatedString',
                data: { name, text: quasi.value.raw.trim() },
              });
              return;
            }
          }
        }
      },
    };
  },
};
