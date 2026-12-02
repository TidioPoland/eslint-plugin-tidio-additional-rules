'use strict';

const REPLACEMENTS = new Map([
  ['useSelector', 'useAppSelector'],
  ['useDispatch', 'useAppDispatch'],
]);

module.exports = {
  meta: {
    docs: {
      description:
        'useSelector and useDispatch should not be imported in webApp and mobileApp',
    },
    schema: [
      {
        module: {
          type: 'string',
          required: true,
        },
      },
    ],
    messages: {
      useAppHooks:
        '{{ incorrect }} should not be used in {{ module }}, use {{ correct }} instead',
    },
  },

  create(context) {
    const { module } = context.options[0] || { module: '' };
    const fileName = context.filename;
    if (fileName.includes('.test.') || !fileName.includes(module)) {
      return {};
    }
    return {
      ImportDeclaration(node) {
        if (node.source.value !== 'react-redux') {
          return;
        }
        const incorrectVariables = [];
        const correctVariables = [];
        for (const specifier of node.specifiers) {
          const replacement = REPLACEMENTS.get(specifier.imported.name);
          if (replacement) {
            incorrectVariables.push(specifier.imported.name);
            correctVariables.push(replacement);
          }
        }
        if (incorrectVariables.length === 0) {
          return;
        }
        context.report({
          node,
          messageId: 'useAppHooks',
          data: {
            incorrect: incorrectVariables.join(', '),
            module,
            correct: correctVariables.join(', '),
          },
        });
      },
    };
  },
};
