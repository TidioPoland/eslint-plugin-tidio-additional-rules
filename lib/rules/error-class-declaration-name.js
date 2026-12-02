'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'Force adding "Error" to class that extends Error class.',
    },
    schema: [],
    messages: {
      missingErrorInName:
        'Class that extends Error should have "Error" in class name.',
    },
  },

  create(context) {
    if (context.filename.includes('.test.')) {
      return {};
    }

    return {
      ClassDeclaration(node) {
        const isSubclassOfError =
          node.superClass && node.superClass.name === 'Error';

        if (isSubclassOfError && !node.id.name.includes('Error')) {
          context.report({
            node,
            messageId: 'missingErrorInName',
          });
        }
      },
    };
  },
};
