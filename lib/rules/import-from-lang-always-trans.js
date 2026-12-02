'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'Import from lang module should always be trans',
    },
    schema: [],
    messages: {
      importAsTrans:
        'Lang module should be imported as trans. Currently it is "{{ name }}"',
    },
  },

  create(context) {
    return {
      ImportDeclaration(node) {
        if (node.source.value !== 'lang') {
          return;
        }
        for (const specifier of node.specifiers) {
          if (
            specifier.type === 'ImportDefaultSpecifier' &&
            specifier.local.name !== 'trans'
          ) {
            context.report({
              node,
              messageId: 'importAsTrans',
              data: { name: specifier.local.name },
            });
          }
        }
      },
    };
  },
};
