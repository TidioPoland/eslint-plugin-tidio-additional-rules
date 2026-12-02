'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'Always pass memoized components to components',
    },
    schema: [
      {
        type: 'object',
        properties: {
          ignoredComponentNames: {
            type: 'array',
            items: { type: 'string' },
            default: [],
          },
          ignoredPropNames: {
            type: 'array',
            items: { type: 'string' },
            default: [],
          },
        },
        additionalProperties: false,
      },
    ],
    messages: {
      mustMemoize: 'Always pass memoized components to components',
    },
  },

  create(context) {
    const filename = context.filename;
    if (filename.endsWith('.test.tsx') || filename.endsWith('.stories.tsx')) {
      return {};
    }

    const memoizedIdentifiers = new Set();
    const possiblyJSXIdentifiers = new Set();

    const options = context.options?.[0] || {};
    const ignoredComponentNames = new Set(options.ignoredComponentNames || []);
    const ignoredPropNames = new Set(options.ignoredPropNames || []);

    function isIgnoredJSXElement(element) {
      if (
        element &&
        element.type === 'JSXElement' &&
        element.openingElement.name &&
        element.openingElement.name.type === 'JSXIdentifier'
      ) {
        return ignoredComponentNames.has(element.openingElement.name.name);
      }
      return false;
    }

    function containsNonMemoizedJSX(expr) {
      if (!expr) return false;

      switch (expr.type) {
        case 'JSXElement':
          return !isIgnoredJSXElement(expr);

        case 'Identifier':
          return (
            !memoizedIdentifiers.has(expr.name) &&
            possiblyJSXIdentifiers.has(expr.name)
          );

        case 'ConditionalExpression':
          return (
            containsNonMemoizedJSX(expr.consequent) ||
            containsNonMemoizedJSX(expr.alternate)
          );

        case 'LogicalExpression':
          return (
            containsNonMemoizedJSX(expr.left) ||
            containsNonMemoizedJSX(expr.right)
          );

        default:
          return false;
      }
    }

    return {
      VariableDeclarator(node) {
        const { id, init } = node;
        if (id.type !== 'Identifier' || !init) {
          return;
        }

        if (init.type === 'CallExpression' && init.callee.name === 'useMemo') {
          memoizedIdentifiers.add(id.name);
        } else if (init.type === 'JSXElement') {
          possiblyJSXIdentifiers.add(id.name);
        }
      },

      JSXAttribute(node) {
        const parent = node.parent;
        if (!parent || !parent.name || parent.name.type !== 'JSXIdentifier') {
          return;
        }

        if (
          ignoredComponentNames.has(parent.name.name) ||
          ignoredPropNames.has(node.name.name)
        ) {
          return;
        }

        if (
          node.value &&
          node.value.type === 'JSXExpressionContainer' &&
          containsNonMemoizedJSX(node.value.expression)
        ) {
          context.report({
            node,
            messageId: 'mustMemoize',
          });
        }
      },
    };
  },
};
