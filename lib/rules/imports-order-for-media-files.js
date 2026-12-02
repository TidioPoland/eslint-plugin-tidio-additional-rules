'use strict';

const LESS_FILE = /\.less$/i;
const MEDIA_FILE = /\.(mp3|mp4|avi|webm|jpeg|jpg|png|bmp|gif|svg|mov)$/i;
const JS_FILE = /\.(js|jsx)$/i;

const isLessFile = (name) => LESS_FILE.test(name);

const isMediaFile = (name) => MEDIA_FILE.test(name);

const isJSImport = (name) => {
  const nameWithoutPath = name.replace(/\.\.\//gi, '').replace(/\.\//gi, '');
  return JS_FILE.test(nameWithoutPath) || nameWithoutPath.indexOf('.') === -1;
};

module.exports = {
  meta: {
    docs: {
      description: 'Import media files after js files and less files',
    },
    schema: [],
    messages: {
      mediaImportTooEarly:
        'Media files should be imported after js files, libraries and less files - "{{ e }}"',
    },
  },

  create(context) {
    return {
      Program(program) {
        if (!program.body) {
          return;
        }
        const imports = program.body.filter(
          (node) => node.type === 'ImportDeclaration',
        );
        imports.forEach((singleImport, i) => {
          if (
            !singleImport.source ||
            !singleImport.source.value ||
            !isMediaFile(singleImport.source.value)
          ) {
            return;
          }
          for (let j = i + 1; j < imports.length; j += 1) {
            const laterSource = imports[j].source && imports[j].source.value;
            if (
              laterSource &&
              !isMediaFile(laterSource) &&
              (isLessFile(laterSource) || isJSImport(laterSource))
            ) {
              context.report({
                node: singleImport,
                messageId: 'mediaImportTooEarly',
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
