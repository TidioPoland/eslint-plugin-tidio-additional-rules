'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'Require enum declarations identifiers to be PascalCase',
    },
    schema: [],
    messages: {
      notPascalCase:
        'Wrong enum declaration identifier "{{ enumName }}". It should be PascalCase.',
    },
  },

  create(context) {
    return {
      TSEnumDeclaration(node) {
        const enumName = node.id.name;
        if (!/^[A-Z][a-z0-9]+(?:[A-Z][a-z0-9]+)*$/.test(enumName)) {
          context.report({
            node,
            messageId: 'notPascalCase',
            data: { enumName },
          });
        }
      },
    };
  },
};
