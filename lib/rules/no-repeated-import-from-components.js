'use strict';

const DUPLICATED_PATH = /components\/\b(\w+)\/\1\b/;

module.exports = {
  meta: {
    docs: {
      description:
        'components in "components" import should have index.ts to not have duplicated import paths',
    },
    schema: [],
    messages: {
      missingIndexFile:
        'Component "{{ componentFileName }}" should have index.ts file to have import like "components/{{ componentFileName }}"',
    },
  },

  create(context) {
    if (context.filename.includes('.test.')) {
      return {};
    }
    return {
      ImportDeclaration(node) {
        const importText = node.source.value || '';
        const pathSplit = importText.split('/');
        if (pathSplit.length <= 2 || pathSplit[0] !== 'components') {
          return;
        }
        const duplicatedPath = importText.match(DUPLICATED_PATH);
        if (!duplicatedPath) {
          return;
        }
        context.report({
          node,
          messageId: 'missingIndexFile',
          data: { componentFileName: duplicatedPath[1] },
        });
      },
    };
  },
};
