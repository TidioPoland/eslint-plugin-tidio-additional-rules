'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'There should always be a default export',
    },
    schema: [],
    messages: {
      missingDefaultExport: 'There should be a default export in this file',
    },
  },

  create(context) {
    if (context.filename.includes('.test.')) {
      return {};
    }
    let hasDefaultExport = false;
    return {
      ExportDefaultDeclaration() {
        hasDefaultExport = true;
      },
      'Program:exit'(node) {
        if (!hasDefaultExport) {
          context.report({
            node: node.body[0] ?? node,
            messageId: 'missingDefaultExport',
          });
        }
      },
    };
  },
};
