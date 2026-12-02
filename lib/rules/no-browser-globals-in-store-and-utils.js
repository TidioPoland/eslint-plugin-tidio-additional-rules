'use strict';

const BROWSER_GLOBALS = [
  /^(session|local)Storage$/,
  /^navigator$/,
  /^window/,
  /^document/,
];

module.exports = {
  meta: {
    docs: {
      description:
        "store and utils directories shouldn't use global browser variables",
    },
    schema: [],
    messages: {
      unexpectedGlobal: 'Unexpected use of {{name}}.',
    },
  },

  create(context) {
    const fileName = context.filename;
    if (
      fileName.includes('.test.') ||
      !(fileName.includes('/utils/') || fileName.includes('/store/'))
    ) {
      return {};
    }
    return {
      Identifier(node) {
        BROWSER_GLOBALS.forEach((regex) => {
          if (regex.test(node.name)) {
            context.report({
              node,
              messageId: 'unexpectedGlobal',
              data: { name: node.name },
            });
          }
        });
      },
    };
  },
};
