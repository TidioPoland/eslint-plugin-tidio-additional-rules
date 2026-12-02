'use strict';

const isFunctionComponent = (node) =>
  node.id.type === 'Identifier' &&
  node.init?.type === 'ArrowFunctionExpression' &&
  /^[A-Z]/.test(node.id.name);

const isFunction = (node) =>
  node?.type === 'ArrowFunctionExpression' ||
  node?.type === 'FunctionExpression';

module.exports = {
  meta: {
    docs: {
      description: 'Always pass memoized functions to components',
    },
    schema: [],
    messages: {
      mustMemoize: 'Always pass memoized functions to components',
    },
  },

  create(context) {
    const componentLocalFunctions = [];

    return {
      VariableDeclarator(node) {
        if (isFunctionComponent(node)) {
          componentLocalFunctions.push(new Set([node.id.name]));
          return;
        }
        if (componentLocalFunctions.length > 0 && isFunction(node.init)) {
          componentLocalFunctions.at(-1).add(node.id.name);
        }
      },
      'VariableDeclarator:exit'(node) {
        if (isFunctionComponent(node)) {
          componentLocalFunctions.pop();
        }
      },

      JSXAttribute(node) {
        if (node.value?.type !== 'JSXExpressionContainer') {
          return;
        }

        const elementName = node.parent.name;
        if (
          elementName.type === 'JSXIdentifier' &&
          /^[a-z]/.test(elementName.name)
        ) {
          return;
        }

        const expr = node.value.expression;
        const isLocalFunction =
          expr.type === 'Identifier' &&
          componentLocalFunctions.at(-1)?.has(expr.name);

        if (isLocalFunction || isFunction(expr)) {
          context.report({ node: expr, messageId: 'mustMemoize' });
        }
      },
    };
  },
};
