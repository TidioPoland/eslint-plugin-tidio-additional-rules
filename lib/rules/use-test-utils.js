'use strict';

const FORBIDDEN_IMPORTS = [
  'userEvent',
  'QueryClient',
  'QueryClientProvider',
  'ToastManager',
];

module.exports = {
  meta: {
    docs: {
      description:
        "userEvent, QueryClientProvider, ToastManager shouldn't be imported directly in tests. Use methods provided in testHelpers.",
    },
    schema: [],
    messages: {
      useTestUtils:
        "userEvent, QueryClientProvider, ToastManager shouldn't be imported directly in tests. Use methods provided in testHelpers.",
    },
  },

  create(context) {
    if (!context.filename.includes('.test.')) {
      return {};
    }
    return {
      ImportDeclaration(node) {
        const hasForbiddenImport = node.specifiers.some((specifier) =>
          FORBIDDEN_IMPORTS.includes(specifier.local.name),
        );
        if (hasForbiddenImport) {
          context.report({ node, messageId: 'useTestUtils' });
        }
      },
    };
  },
};
