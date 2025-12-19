/**
 * Configuração do Vitest
 *
 * Vitest é um framework de testes nativo do Vite,
 * com suporte completo a TypeScript e Vue.
 *
 * @see https://vitest.dev/config/
 */
import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      // Ambiente de testes (simula browser)
      environment: 'happy-dom',

      // Arquivos de teste
      include: ['src/**/*.{test,spec}.{js,ts}'],

      // Arquivos a ignorar
      exclude: ['node_modules', 'dist'],

      // Globals (describe, it, expect sem importar)
      globals: true,

      // Cobertura de código
      coverage: {
        provider: 'v8',
        reporter: ['text', 'json', 'html'],
        exclude: [
          'node_modules/',
          'src/__tests__/',
          '**/*.d.ts',
          '**/*.config.*',
        ],
      },

      // Timeout para testes
      testTimeout: 10000,
    },
  })
)
