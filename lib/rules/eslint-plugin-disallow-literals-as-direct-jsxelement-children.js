'use strict';

const ALLOWED_STRINGS = ['&times;', '&nbsp;', '&raquo;', '&hellip;'];

module.exports = {
  meta: {
    docs: {
      description: 'Disallow string literals as direct JSXElement children',
    },
    schema: [],
    messages: {
      unexpectedLiteral:
        'Unexpected literal used as direct child of JSXElement - {{ e }}',
    },
  },

  create(context) {
    if (context.filename.includes('.test.')) {
      return {};
    }
    return {
      JSXElement(node) {
        const directLiterals = node.children.filter(
          (c) => c.type === 'JSXText' || c.type === 'Literal',
        );
        directLiterals.forEach((literal) => {
          const trimmed = literal.value.replace(/\W|\d/g, '');
          const trimmedWhiteSpace = literal.value.trim();
          if (
            trimmed.length > 1 &&
            ALLOWED_STRINGS.indexOf(trimmedWhiteSpace) === -1 &&
            trimmedWhiteSpace.indexOf('http') === -1
          ) {
            context.report({
              node: literal,
              messageId: 'unexpectedLiteral',
              data: { e: trimmedWhiteSpace },
            });
          }
        });
      },
    };
  },
};
