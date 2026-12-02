'use strict';

const MAX_PROPERTY_LENGTH = 3;

module.exports = {
  meta: {
    docs: {
      description: 'Prefer type reference instead of inline type annotation.',
    },
    schema: [],
    messages: {
      preferTypeReference: `Prefer type reference instead of inline type annotation when number of parameters is greater than ${MAX_PROPERTY_LENGTH}.`,
    },
  },

  create(context) {
    const filename = context.filename;
    if (filename.includes('.test.') || !filename.includes('.tsx')) {
      return {};
    }

    function assert(node) {
      for (const param of node.params) {
        const annotationType =
          param && param.typeAnnotation && param.typeAnnotation.typeAnnotation;
        if (!annotationType) {
          return;
        }
        if (
          annotationType.type === 'TSTypeLiteral' &&
          annotationType.members.length > MAX_PROPERTY_LENGTH
        ) {
          context.report({ node, messageId: 'preferTypeReference' });
        }
      }
    }

    return {
      ArrowFunctionExpression: assert,
      FunctionDeclaration: assert,
    };
  },
};
