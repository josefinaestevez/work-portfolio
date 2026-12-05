import { createConfigForNuxt } from '@nuxt/eslint-config/flat'
import prettier from 'eslint-config-prettier'

export default createConfigForNuxt().append(
  { ignores: ['playwright-report/**', 'test-results/**'] },
  prettier,
  {
    rules: {
      // Page and section components use single-word names (e.g. Contact, Footer).
      'vue/multi-word-component-names': 'off',
    },
  }
)
