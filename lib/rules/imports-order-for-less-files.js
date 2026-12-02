'use strict';

const LESS_FILE = /\.less$/i;
const JS_EXTENSION = /\.(js|jsx)$/i;
const MEDIA_EXTENSION = /\.(mp3|mp4|avi|webm|jpeg|jpg|png|bmp|gif|svg|mov)$/i;

const isLessFile = (name) => LESS_FILE.test(name);

const hasNonJSExtension = (name) => {
  const nameWithoutPath = name.replace(/\.\.\//gi, '').replace(/\.\//gi, '');
  if (JS_EXTENSION.test(nameWithoutPath)) {
    return false;
  }
  if (nameWithoutPath.indexOf('.') === -1) {
    return false;
  }
  return MEDIA_EXTENSION.test(nameWithoutPath);
};

module.exports = {
  meta: {
    docs: {
      description: 'Always put less files as last ones',
    },
    schema: [],
    messages: {
      lessAfterJs:
        'Less files should be imported after js files and libraries - "{{ e }}"',
    },
  },

  create(context) {
    return {
      Program(nodes) {
        if (!nodes.body) {
          return;
        }
        const imports = nodes.body.filter(
          (node) => node.type === 'ImportDeclaration',
        );
        imports.forEach((singleImport, i) => {
          if (
            !singleImport.source ||
            !singleImport.source.value ||
            !isLessFile(singleImport.source.value)
          ) {
            return;
          }
          for (let j = i + 1; j < imports.length; j += 1) {
            if (
              imports[j].source &&
              imports[j].source.value &&
              !isLessFile(imports[j].source.value) &&
              !hasNonJSExtension(imports[j].source.value)
            ) {
              context.report({
                node: singleImport,
                messageId: 'lessAfterJs',
                data: { e: singleImport.source.value.trim() },
              });
              break;
            }
          }
        });
      },
    };
  },
};
