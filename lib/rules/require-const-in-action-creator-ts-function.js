'use strict';

const ACTIONS_TS_FILE = /actions(ts){0,1}\.ts$/i;

module.exports = {
  meta: {
    docs: {
      description: 'Function should return data with <const>',
    },
    schema: [],
    messages: {
      requireConst:
        'Return in TS action creator should use <const> before returned object',
    },
  },

  create(context) {
    const filename = context.filename;
    if (filename.includes('.test.') || !ACTIONS_TS_FILE.test(filename)) {
      return {};
    }

    return {
      ReturnStatement(node) {
        if (
          !node.parent ||
          !node.parent.body ||
          node.parent.body.length === 0
        ) {
          context.report({
            node,
            messageId: 'requireConst',
          });
        }
        const returnNode = node.parent.body.find(
          (valueNode) => valueNode.type === 'ReturnStatement',
        );
        if (
          !returnNode ||
          !returnNode.argument ||
          returnNode.argument.type !== 'TSTypeAssertion' ||
          returnNode.argument.typeAnnotation.type !== 'TSTypeReference' ||
          !returnNode.argument.typeAnnotation.typeName ||
          returnNode.argument.typeAnnotation.typeName.name !== 'const'
        ) {
          context.report({
            node,
            messageId: 'requireConst',
          });
        }
      },
    };
  },
};
