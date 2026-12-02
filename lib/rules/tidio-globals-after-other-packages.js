'use strict';

const helpers = require('./helpers');

module.exports = {
  meta: {
    docs: {
      description:
        'Disallow tidio packages before or mixed with other packages',
    },
    schema: [
      {
        modules: {
          type: 'array',
          required: true,
        },
      },
    ],
    messages: {
      importTooEarly:
        "'{{ tidioImport }}' import should occur after '{{ otherImport }}'",
    },
  },

  create(context) {
    if (context.filename.includes('.test.')) {
      return {};
    }
    const { modules } = context.options[0] || {
      modules: helpers.defaultTidioModules,
    };
    return {
      Program(node) {
        const allAbsoluteImportNodes = node.body.filter(
          (element) =>
            element.type === 'ImportDeclaration' &&
            !element.source.value.startsWith('.'),
        );
        for (let i = 0; i < allAbsoluteImportNodes.length; i += 1) {
          const tidioImport = allAbsoluteImportNodes[i].source.value;
          if (!helpers.isNodeTidioModule(modules, tidioImport)) {
            continue;
          }
          for (let j = allAbsoluteImportNodes.length - 1; j >= i; j -= 1) {
            const otherImport = allAbsoluteImportNodes[j].source.value;
            if (!helpers.isNodeTidioModule(modules, otherImport)) {
              context.report({
                node: allAbsoluteImportNodes[i],
                messageId: 'importTooEarly',
                data: { tidioImport, otherImport },
              });
              break;
            }
          }
        }
      },
    };
  },
};
