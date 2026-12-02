'use strict';

module.exports = {
  meta: {
    docs: {
      description:
        'disallow useNavigate import from react-router-dom, use useStableNavigate instead to prevent re-renders',
    },
    schema: [
      {
        module: {
          type: 'string',
        },
      },
    ],
    messages: {
      useStableNavigate:
        'Use useStableNavigate instead of useNavigate to prevent unnecessary re-renders',
    },
  },

  create(context) {
    const { module } = context.options[0] || { module: '' };
    const fileName = context.filename;
    if (fileName.includes('.test.') || (module && !fileName.includes(module))) {
      return {};
    }
    return {
      ImportDeclaration(node) {
        if (node.source.value !== 'react-router-dom') {
          return;
        }
        const useNavigateSpecifier = node.specifiers.find(
          (specifier) =>
            specifier.type === 'ImportSpecifier' &&
            specifier.imported.name === 'useNavigate',
        );
        if (useNavigateSpecifier) {
          context.report({
            node: useNavigateSpecifier,
            messageId: 'useStableNavigate',
          });
        }
      },
    };
  },
};
