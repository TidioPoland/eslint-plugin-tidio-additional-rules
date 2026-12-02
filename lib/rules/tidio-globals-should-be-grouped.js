'use strict';

const helpers = require('./helpers');

module.exports = {
  meta: {
    docs: {
      description: 'Require grouping tidio imports',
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
      importOrder: "'{{ current }}' import should occur after '{{ family }}'",
    },
  },

  create(context) {
    if (context.filename.includes('.test.')) {
      return {};
    }
    const { modules } = context.options[0] || {
      modules: helpers.defaultTidioModules,
    };

    const checkIfImportIsSeparatedWithItsFamily = (
      allAbsoluteImportNodes,
      i,
      j,
      alreadyReported,
      level,
      nameToCompare,
    ) => {
      if (alreadyReported.includes(allAbsoluteImportNodes[j].source.value)) {
        return;
      }
      for (let k = allAbsoluteImportNodes.length - 1; k >= j; k -= 1) {
        const errorName = allAbsoluteImportNodes[k].source.value.split('/');
        if (errorName[level] === nameToCompare[level]) {
          alreadyReported.push(
            allAbsoluteImportNodes[i].source.value,
            allAbsoluteImportNodes[j].source.value,
            allAbsoluteImportNodes[k].source.value,
          );
          context.report({
            node: allAbsoluteImportNodes[j],
            messageId: 'importOrder',
            data: {
              current: allAbsoluteImportNodes[j].source.value,
              family: allAbsoluteImportNodes[k].source.value,
            },
          });
          break;
        }
      }
    };

    return {
      Program(node) {
        const allAbsoluteImportNodes = node.body.filter(
          (element) =>
            element.type === 'ImportDeclaration' &&
            helpers.isNodeTidioModule(modules, element.source.value),
        );
        const alreadyReported = [];
        for (let i = 0; i < allAbsoluteImportNodes.length; i += 1) {
          if (
            alreadyReported.includes(allAbsoluteImportNodes[i].source.value)
          ) {
            continue;
          }
          const name = allAbsoluteImportNodes[i].source.value.split('/');
          for (let j = i + 1; j < allAbsoluteImportNodes.length; j += 1) {
            const currentName =
              allAbsoluteImportNodes[j].source.value.split('/');
            if (name[0] !== currentName[0]) {
              checkIfImportIsSeparatedWithItsFamily(
                allAbsoluteImportNodes,
                i,
                j,
                alreadyReported,
                0,
                name,
              );
            } else if (name[1] && name[1] !== currentName[1]) {
              checkIfImportIsSeparatedWithItsFamily(
                allAbsoluteImportNodes,
                i,
                j,
                alreadyReported,
                1,
                name,
              );
            }
          }
        }
      },
    };
  },
};
