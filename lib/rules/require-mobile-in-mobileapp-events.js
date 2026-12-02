'use strict';

module.exports = {
  meta: {
    docs: {
      description: 'All events in mobile app should start with Mobile:',
    },
    schema: [],
    messages: {
      missingMobilePrefix:
        'All mobile app events should start with "Mobile:". Got "{{ eventName }}"',
    },
  },

  create(context) {
    if (context.filename.includes('.test.')) {
      return {};
    }
    return {
      CallExpression(node) {
        if (
          !node.callee ||
          !node.arguments ||
          !node.arguments[0] ||
          !node.arguments[0].value
        ) {
          return;
        }
        if (node.callee.name !== 'trackCall') {
          return;
        }
        const eventName = node.arguments[0].value;
        if (eventName.startsWith('Mobile: ')) {
          return;
        }
        context.report({
          node,
          messageId: 'missingMobilePrefix',
          data: { eventName },
        });
      },
    };
  },
};
