/**
 * ESLint Configuration (Flat Config - ESLint 9+)
 *
 * ESLint é uma ferramenta de LINTING que analisa seu código
 * e encontra problemas antes mesmo de executar.
 *
 * CONCEITOS IMPORTANTES:
 * - Linting: Análise estática de código para encontrar erros
 * - Rules: Regras que definem o que é permitido ou não
 * - Plugins: Extensões que adicionam novas regras
 *
 * COMO USAR:
 * - npm run lint: Verifica erros
 * - npm run lint:fix: Corrige erros automaticamente
 *
 * @see https://eslint.org/docs/latest/use/configure/
 */
import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import * as parserVue from 'vue-eslint-parser'
import tseslint from 'typescript-eslint'

export default [
  // Configuração base do JavaScript
  js.configs.recommended,

  // Configuração do TypeScript
  ...tseslint.configs.recommended,

  // Configuração do Vue
  ...pluginVue.configs['flat/recommended'],

  // Configuração customizada
  {
    // Arquivos que serão analisados
    files: ['src/**/*.{js,ts,vue}'],

    // Parser para arquivos Vue
    languageOptions: {
      parser: parserVue,
      parserOptions: {
        parser: tseslint.parser,
        sourceType: 'module',
        ecmaVersion: 'latest',
      },
      // Globais do ambiente browser
      globals: {
        window: 'readonly',
        document: 'readonly',
        localStorage: 'readonly',
        console: 'readonly',
        setTimeout: 'readonly',
        clearTimeout: 'readonly',
        setInterval: 'readonly',
        clearInterval: 'readonly',
        HTMLTextAreaElement: 'readonly',
        KeyboardEvent: 'readonly',
        performance: 'readonly',
        Event: 'readonly',
        HTMLElement: 'readonly',
      },
    },

    /**
     * REGRAS
     *
     * Níveis:
     * - 'off' ou 0: Desativada
     * - 'warn' ou 1: Aviso (não bloqueia)
     * - 'error' ou 2: Erro (bloqueia)
     */
    rules: {
      // ===== REGRAS GERAIS =====

      // Prefira const quando a variável não é reatribuída
      'prefer-const': 'warn',

      // Evite console.log em produção (warn para desenvolvimento)
      'no-console': 'warn',

      // Não use debugger em produção
      'no-debugger': 'warn',

      // ===== REGRAS TYPESCRIPT =====

      // Permite usar 'any' mas avisa (útil enquanto aprende)
      '@typescript-eslint/no-explicit-any': 'warn',

      // Permite variáveis não usadas com underscore (_var)
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],

      // ===== REGRAS VUE =====

      // Ordem dos atributos em templates (organização)
      'vue/attributes-order': 'warn',

      // Nome de componente deve ter múltiplas palavras (convenção Vue)
      'vue/multi-word-component-names': 'off', // Desativado para flexibilidade

      // Permite v-html (necessário para o conteúdo das lições)
      'vue/no-v-html': 'off',

      // Máximo de atributos por linha para legibilidade
      'vue/max-attributes-per-line': [
        'warn',
        {
          singleline: 3,
          multiline: 1,
        },
      ],

      // Ordem das seções no SFC (script, template, style)
      'vue/block-order': [
        'warn',
        {
          order: ['script', 'template', 'style'],
        },
      ],

      // Define macros são automaticamente importados
      'vue/define-macros-order': [
        'warn',
        {
          order: ['defineProps', 'defineEmits'],
        },
      ],
    },
  },

  // Ignora arquivos de build e dependências
  {
    ignores: ['dist/**', 'node_modules/**', '*.config.js', '*.config.ts'],
  },
]
