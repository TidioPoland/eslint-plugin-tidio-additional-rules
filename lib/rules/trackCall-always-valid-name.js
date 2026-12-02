'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'trackCall should always be imported as trackCall',
    },
    schema: [],
    messages: {
      renamedTrackCall:
        'trackCall should always be imported as trackCall. Currently it is "{{ name }}"',
    },
  },

  create(context) {
    return {
      ImportDeclaration(node) {
        if (node.source.value !== 'track') {
          return;
        }
        for (const specifier of node.specifiers) {
          if (
            specifier.type === 'ImportSpecifier' &&
            specifier.imported.name === 'trackCall' &&
            specifier.local.name !== 'trackCall'
          ) {
            context.report({
              node,
              messageId: 'renamedTrackCall',
              data: { name: specifier.local.name },
            });
          }
        }
      },
    };
  },
};
