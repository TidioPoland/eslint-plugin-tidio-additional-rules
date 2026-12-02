'use strict';

module.exports = {
  meta: {
    docs: {
      description:
        'enforce that Navigate components always have a replace prop to prevent redirection loops',
    },
    schema: [],
    messages: {
      missingReplaceProp:
        'Navigate component must have an explicit replace prop to prevent redirection loops',
      replaceFalseNotAllowed:
        'Navigate component should avoid replace={false} as it can cause redirection loops when users navigate back',
    },
  },

  create(context) {
    return {
      JSXElement(node) {
        const elementName = node.openingElement.name;
        if (
          elementName.type !== 'JSXIdentifier' ||
          elementName.name !== 'Navigate'
        ) {
          return;
        }

        const replaceProp = node.openingElement.attributes.find(
          (attr) =>
            attr.type === 'JSXAttribute' &&
            attr.name &&
            attr.name.name === 'replace',
        );

        if (!replaceProp) {
          context.report({
            node: node.openingElement,
            messageId: 'missingReplaceProp',
          });
        } else if (
          replaceProp.value &&
          replaceProp.value.type === 'JSXExpressionContainer' &&
          replaceProp.value.expression.type === 'Literal' &&
          replaceProp.value.expression.value === false
        ) {
          context.report({
            node: replaceProp,
            messageId: 'replaceFalseNotAllowed',
          });
        }
      },
    };
  },
};
