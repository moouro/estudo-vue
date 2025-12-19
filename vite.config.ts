/**
 * Vite Configuration
 *
 * Este arquivo configura o bundler Vite para o projeto.
 *
 * CONCEITOS IMPORTANTES:
 * - Aliases: Atalhos para imports (@/ ao invés de ../../)
 * - Plugins: Extensões que adicionam funcionalidades
 * - Build: Configurações de produção
 *
 * @see https://vitejs.dev/config/
 */
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [
    /**
     * Plugin oficial do Vue para Vite
     * Permite usar Single File Components (.vue)
     */
    vue(),
  ],

  /**
   * Resolve - Configuração de resolução de módulos
   *
   * Os aliases permitem imports mais limpos:
   * - Antes: import X from '../../../components/X.vue'
   * - Depois: import X from '@/components/X.vue'
   */
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "@components": fileURLToPath(
        new URL("./src/components", import.meta.url)
      ),
      "@views": fileURLToPath(new URL("./src/views", import.meta.url)),
      "@stores": fileURLToPath(new URL("./src/stores", import.meta.url)),
      "@composables": fileURLToPath(
        new URL("./src/composables", import.meta.url)
      ),
      "@utils": fileURLToPath(new URL("./src/utils", import.meta.url)),
      "@types": fileURLToPath(new URL("./src/types", import.meta.url)),
      "@config": fileURLToPath(new URL("./src/config", import.meta.url)),
      "@content": fileURLToPath(new URL("./src/content", import.meta.url)),
      "@assets": fileURLToPath(new URL("./src/assets", import.meta.url)),
    },
  },

  /**
   * Server - Configurações do servidor de desenvolvimento
   */
  server: {
    port: 3000,
    open: true, // Abre o navegador automaticamente
    cors: true,
  },

  /**
   * Build - Configurações de produção
   *
   * Chunk splitting separa o código em arquivos menores,
   * melhorando o carregamento inicial da página.
   */
  build: {
    // Gera sourcemaps para debug em produção
    sourcemap: true,

    // Configuração de chunks (divisão de código)
    rollupOptions: {
      output: {
        manualChunks: {
          // Separa as dependências do Vue em um chunk
          "vue-vendor": ["vue", "vue-router", "pinia"],
          // Separa o highlight.js (biblioteca grande)
          highlight: ["highlight.js"],
        },
      },
    },

    // Tamanho máximo de chunk antes de warning (em kB)
    chunkSizeWarningLimit: 500,
  },

  /**
   * CSS - Configurações de processamento CSS
   */
  css: {
    devSourcemap: true,
  },
});
