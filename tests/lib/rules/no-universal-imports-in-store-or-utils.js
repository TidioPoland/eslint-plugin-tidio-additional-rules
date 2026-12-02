'use strict';
//------------------------------------------------------------------------------
// Requirements
//------------------------------------------------------------------------------

var rule = require('../../../lib/rules/no-universal-imports-in-store-or-utils'),
  RuleTester = require('eslint').RuleTester;

//------------------------------------------------------------------------------
// Tests
//------------------------------------------------------------------------------
RuleTester.setDefaultConfig({
  languageOptions: {
    ecmaVersion: 6,
    sourceType: 'module',
    parser: require('@typescript-eslint/parser'),
  },
});
var ruleTester = new RuleTester();
ruleTester.run('no-universal-imports-in-store-or-utils', rule, {
  valid: [
    {
      code: `import Something from 'components/Test'`,
      filename: 'packages/webApp/Main.jsx',
    },
  ],

  invalid: [
    {
      code: `import Something from 'components/Test'`,
      filename: 'packages/store/index.js',
      errors: [
        {
          message: `Nothing from components should be imported in 'store/...'`,
        },
      ],
    },
    {
      code: `import Something from 'components/Test'`,
      filename: 'packages/utils/api/index.js',
      errors: [
        {
          message: `Nothing from components should be imported in 'utils/...'`,
        },
      ],
    },
    {
      code: `import { rgba } from 'design'`,
      filename: 'packages/store/index.js',
      errors: [
        {
          message: `Nothing from design should be imported in 'store/...'`,
        },
      ],
    },
    {
      code: `import { useGreatThings } from 'hooks'`,
      filename: 'packages/store/index.js',
      errors: [
        {
          message: `Nothing from hooks should be imported in 'store/...'`,
        },
      ],
    },
    {
      code: `import { useGreatThings } from 'hooks'`,
      filename: 'packages/utils/index.js',
      errors: [
        {
          message: `Nothing from hooks should be imported in 'utils/...'`,
        },
      ],
    },
    {
      code: `import { rgba } from 'design'`,
      filename: 'packages/utils/index.js',
      errors: [
        {
          message: `Nothing from design should be imported in 'utils/...'`,
        },
      ],
    },
    {
      code: `import trans from 'lang'`,
      filename: 'packages/utils/index.js',
      errors: [
        {
          message: `Nothing from lang should be imported in 'utils/...'`,
        },
      ],
    },
    {
      code: `import trans from 'lang'`,
      filename: 'packages/store/index.js',
      errors: [
        {
          message: `Nothing from lang should be imported in 'store/...'`,
        },
      ],
    },
  ],
});
