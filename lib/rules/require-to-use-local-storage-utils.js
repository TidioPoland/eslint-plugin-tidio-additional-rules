'use strict';

const MESSAGE_IDS = new Map([
  ['getItem', 'noGetItem'],
  ['setItem', 'noSetItem'],
  ['removeItem', 'noRemoveItem'],
]);

module.exports = {
  meta: {
    docs: {
      description: 'Disallow to use localStorage directly',
    },
    schema: [],
    messages: {
      noGetItem:
        'localStorage.getItem is not allowed. Use localStorageGetItem from helpers instead.',
      noSetItem:
        'localStorage.setItem is not allowed. Use localStorageSetItem from helpers instead.',
      noRemoveItem:
        'localStorage.removeItem is not allowed. Use localStorageRemoveItem from helpers instead.',
    },
  },

  create(context) {
    return {
      Identifier(node) {
        if (!node.parent.object || node.parent.object.name !== 'localStorage') {
          return;
        }
        const messageId = MESSAGE_IDS.get(node.name);
        if (messageId) {
          context.report({
            node,
            messageId,
          });
        }
      },
    };
  },
};
