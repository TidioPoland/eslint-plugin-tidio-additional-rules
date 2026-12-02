'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'Disallow parameters in handlers functions',
    },
    schema: [],
    messages: {
      noParameters: 'Do not use parameters in handlers.',
    },
  },

  create(context) {
    if (!context.filename.includes('handlers.ts')) {
      return {};
    }

    const mocksImports = new Set();
    const sourceCode = context.sourceCode;

    return {
      ImportDeclaration(node) {
        const source = node.source.value;
        if (source.endsWith('/mocks') || source === './mocks') {
          for (const spec of node.specifiers) {
            if (spec.imported && spec.imported.name) {
              mocksImports.add(spec.imported.name);
            }
          }
        }
      },

      'FunctionDeclaration, FunctionExpression, ArrowFunctionExpression'(node) {
        if (!node.params || node.params.length === 0) return;

        const variablesInScope = sourceCode.getScope(node).variables;

        for (const param of node.params) {
          const paramName =
            param.type === 'Identifier'
              ? param.name
              : param.type === 'AssignmentPattern' &&
                  param.left.type === 'Identifier'
                ? param.left.name
                : null;

          if (!paramName) continue;

          if (paramName === 'body') {
            context.report({ node, messageId: 'noParameters' });
            return;
          }

          if (
            param.type === 'AssignmentPattern' &&
            param.right.type === 'Identifier' &&
            mocksImports.has(param.right.name)
          ) {
            context.report({ node, messageId: 'noParameters' });
            return;
          }

          const paramVar = variablesInScope.find((v) => v.name === paramName);
          const references = paramVar?.references || [];

          const usedInBodyProp = references.some((ref) => {
            let current = ref.identifier;
            while (current && current.parent) {
              const parent = current.parent;
              if (
                parent.type === 'Property' &&
                parent.key.name === 'body' &&
                parent.value === current
              ) {
                return true;
              }
              current = parent;
            }
            return false;
          });

          if (usedInBodyProp) {
            context.report({ node, messageId: 'noParameters' });
            return;
          }
        }
      },
    };
  },
};
