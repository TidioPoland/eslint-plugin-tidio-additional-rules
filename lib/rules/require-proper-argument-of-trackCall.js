'use strict';

const quoteAll = (words) => words.map((word) => `"${word}"`).join(', ');

module.exports = {
  meta: {
    docs: {
      description: 'All amplitude events should have proper capitalization',
    },
    schema: {
      characterLimit: {
        type: 'number',
        required: false,
      },
    },
    messages: {
      notCapitalized:
        'Each word in trackCall event should be capitalized. Got not-capitalized first-letter in {{ words }} word{{ plural }} in "{{ eventName }}".',
      dotInName:
        'Event should not have a dot(.) in event name. Got {{ words }} word{{ plural }} with dot in "{{ eventName }}".',
      tooLong:
        'Event should not be longer than {{ characterLimit }} characters. "{{ eventName }}" is {{ length }} letters long.',
    },
  },

  create(context) {
    if (context.filename.includes('.test.')) {
      return {};
    }
    const { characterLimit } = context.options[0] || { characterLimit: null };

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
        const eventNameSplit = eventName.split(' ');
        const eventsWithSmallLetter = eventNameSplit.filter((event) =>
          event.charAt(0).match(/[a-z]/),
        );
        const plural = eventsWithSmallLetter.length > 1 ? 's' : '';
        if (eventsWithSmallLetter.length > 0) {
          context.report({
            node,
            messageId: 'notCapitalized',
            data: { words: quoteAll(eventsWithSmallLetter), plural, eventName },
          });
        }
        const wordsWithDot = eventNameSplit.filter((event) =>
          event.includes('.'),
        );
        if (wordsWithDot.length > 0) {
          context.report({
            node,
            messageId: 'dotInName',
            data: { words: quoteAll(wordsWithDot), plural, eventName },
          });
        }
        if (characterLimit && eventName.length > characterLimit) {
          context.report({
            node,
            messageId: 'tooLong',
            data: { characterLimit, eventName, length: eventName.length },
          });
        }
      },
    };
  },
};
