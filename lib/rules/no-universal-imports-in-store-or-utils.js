'use strict';

const FORBIDDEN_IMPORTS = ['components', 'hooks', 'design', 'lang'];

module.exports = {
  meta: {
    docs: {
      description: "store and utils shouldn't have non universal imports",
    },
    schema: [],
    messages: {
      forbiddenImport:
        "Nothing from {{ module }} should be imported in '{{ place }}/...'",
    },
  },

  create(context) {
    const fileName = context.filename;
    const isUtils = fileName.includes('/utils/');
    const isStore = fileName.includes('/store/');
    if (fileName.includes('.test.') || (!isUtils && !isStore)) {
      return {};
    }

    return {
      ImportDeclaration(node) {
        const pathSplit = (node.source.value || '').split('/');
        if (!FORBIDDEN_IMPORTS.includes(pathSplit[0])) {
          return;
        }

        context.report({
          node,
          messageId: 'forbiddenImport',
          data: { module: pathSplit[0], place: isUtils ? 'utils' : 'store' },
        });
      },
    };
  },
};
