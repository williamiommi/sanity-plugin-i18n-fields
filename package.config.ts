import {defineConfig} from '@sanity/pkg-utils'

export default defineConfig({
  dist: 'dist',
  tsconfig: 'tsconfig.dist.json',
  // keep package.json#sideEffects unset: the entry and its lazy chunk import CSS
  sideEffects: false,
  css: {
    minify: true,
  },

  // Remove this block to enable strict export validation
  tsdoc: {
    rules: {
      'ae-forgotten-export': 'off',
      'ae-incompatible-release-tags': 'off',
      'ae-internal-missing-underscore': 'off',
      'ae-missing-release-tag': 'off',
    },
  },
})
