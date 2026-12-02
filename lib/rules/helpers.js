const defaultTidioModules = [
  'store',
  'apiData',
  'swal',
  'helpers',
  'design',
  'utils',
  'track',
  'lang',
  'chatData',
  'botsSectionHelpers',
  'upgradeHelpers',
];

const isNodeTidioModule = (modules, nodeValue) =>
  modules.some((module) => nodeValue.startsWith(module));

module.exports = {
  defaultTidioModules,
  isNodeTidioModule,
};
