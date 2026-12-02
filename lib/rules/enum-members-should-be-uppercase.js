'use strict';

const UPPERCASE = /^[A-Z0-9_]*$/;

module.exports = {
  meta: {
    docs: {
      description: 'Require enum members to be UPPERCASE',
    },
    schema: [],
    messages: {
      wrongCase:
        'Wrong enum member case "{{ enumName }}". It should be UPPERCASE.',
    },
  },

  create(context) {
    return {
      TSEnumMember(node) {
        const enumName = node.id.name;
        if (!UPPERCASE.test(enumName)) {
          context.report({ node, messageId: 'wrongCase', data: { enumName } });
        }
      },
    };
  },
};
