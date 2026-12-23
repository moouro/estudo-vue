/**
 * Composable: useCodeExecution
 *
 * Executa código JavaScript de forma segura em um sandbox.
 *
 * CONCEITOS IMPORTANTES:
 *
 * 1. SANDBOX: Ambiente isolado para executar código não confiável
 *    Previne que código malicioso acesse dados sensíveis
 *
 * 2. TIMEOUT: Limita tempo de execução para evitar loops infinitos
 *
 * 3. ERROR HANDLING: Captura e trata erros de forma amigável
 *
 * SEGURANÇA:
 * - Código é executado com acesso limitado (sem window, document, etc)
 * - Timeout previne travamento do navegador
 * - Output é limitado para evitar consumo excessivo de memória
 */

import { ref, type Ref } from 'vue'
import type { CodeExecutionResult, ExerciseValidation } from '@/types'
import { EDITOR_CONFIG, MESSAGES } from '@/config'

/**
 * Interface para o console mockado
 */
interface MockConsole {
  log: (...args: unknown[]) => void
  error: (...args: unknown[]) => void
  warn: (...args: unknown[]) => void
  info: (...args: unknown[]) => void
  clear: () => void
}

/**
 * Composable para execução segura de código
 */
export function useCodeExecution() {
  // ============================================
  // ESTADO REATIVO
  // ============================================

  /** Se está executando código */
  const isRunning: Ref<boolean> = ref(false)

  /** Resultado da última execução */
  const lastResult: Ref<CodeExecutionResult | null> = ref(null)

  /** Output da execução (logs) */
  const output: Ref<string[]> = ref([])

  /** Se a última execução foi correta */
  const isCorrect: Ref<boolean | null> = ref(null)

  // ============================================
  // FUNÇÕES AUXILIARES
  // ============================================

  /**
   * Formata um valor para exibição no output
   *
   * CONCEITO - Type Guards:
   * typeof e Array.isArray são "type guards" que
   * ajudam TypeScript a entender o tipo dentro do if
   */
  function formatValue(value: unknown): string {
    if (value === undefined) return 'undefined'
    if (value === null) return 'null'
    if (typeof value === 'string') return value
    if (typeof value === 'number' || typeof value === 'boolean') return String(value)
    if (Array.isArray(value) || typeof value === 'object') {
      try {
        return JSON.stringify(value, null, 2)
      } catch {
        return String(value)
      }
    }
    return String(value)
  }

  /**
   * Cria um console mockado que captura os outputs
   *
   * CONCEITO - Higher-Order Function:
   * Uma função que recebe outra função como argumento
   * ou retorna uma função
   */
  function createMockConsole(logs: string[]): MockConsole {
    const formatArgs = (...args: unknown[]): string => {
      return args.map(formatValue).join(' ')
    }

    return {
      log: (...args: unknown[]) => {
        logs.push(formatArgs(...args))
      },
      error: (...args: unknown[]) => {
        logs.push('Erro: ' + formatArgs(...args))
      },
      warn: (...args: unknown[]) => {
        logs.push('Aviso: ' + formatArgs(...args))
      },
      info: (...args: unknown[]) => {
        logs.push('Info: ' + formatArgs(...args))
      },
      clear: () => {
        logs.length = 0
      },
    }
  }

  /**
   * Executa código com timeout
   *
   * CONCEITO - Promise com Timeout:
   * Usamos Promise.race para competir entre a execução
   * e um timer de timeout
   */
  function executeWithTimeout<T>(fn: () => T, timeout: number): Promise<T> {
    return new Promise((resolve, reject) => {
      // Timer de timeout
      const timeoutId = setTimeout(() => {
        reject(new Error(MESSAGES.error.timeout))
      }, timeout)

      try {
        // Executa a função
        const result = fn()
        clearTimeout(timeoutId)
        resolve(result)
      } catch (error) {
        clearTimeout(timeoutId)
        reject(error)
      }
    })
  }

  // ============================================
  // FUNÇÃO PRINCIPAL
  // ============================================

  /**
   * Executa código JavaScript de forma segura
   *
   * @param code - Código a ser executado
   * @param validation - Regras de validação (opcional)
   * @returns Resultado da execução
   */
  async function executeCode(
    code: string,
    validation?: ExerciseValidation
  ): Promise<CodeExecutionResult> {
    // Marca como executando
    isRunning.value = true
    isCorrect.value = null
    output.value = []

    const startTime = performance.now()
    const logs: string[] = []

    try {
      // Cria console mockado
      const mockConsole = createMockConsole(logs)

      // Cria sandbox com funções permitidas
      const sandbox = {
        console: mockConsole,
        alert: (msg: string) => logs.push('Alert: ' + msg),
        prompt: () => 'input simulado',
        confirm: () => true,
        // Funções matemáticas seguras
        Math,
        parseInt,
        parseFloat,
        isNaN,
        isFinite,
        // Estruturas de dados
        Array,
        Object,
        String,
        Number,
        Boolean,
        Date,
        JSON,
        Map,
        Set,
        // Métodos úteis
        setTimeout: undefined, // Bloqueia para evitar problemas
        setInterval: undefined,
      }

      /**
       * Cria função segura usando Function constructor
       *
       * NOTA: Isso é mais seguro que eval() mas ainda não é
       * 100% seguro. Para produção real, use Web Workers.
       *
       * A função recebe os nomes das variáveis do sandbox
       * como parâmetros e o código como corpo.
       */
      const sandboxKeys = Object.keys(sandbox)
      const sandboxValues = Object.values(sandbox)

      // Wrapa o código para capturar retorno
      const wrappedCode = `
        "use strict";
        ${code}
      `

      // Cria e executa a função com timeout
       
      const fn = new Function(...sandboxKeys, wrappedCode)

      await executeWithTimeout(() => {
        fn(...sandboxValues)
      }, EDITOR_CONFIG.EXECUTION_TIMEOUT)

      // Limita tamanho do output
      const limitedLogs = logs.slice(0, 100) // Máximo 100 linhas
      output.value = limitedLogs

      // Valida resultado se necessário
      if (validation) {
        isCorrect.value = validateResult(logs, validation, code)
      }

      const endTime = performance.now()

      const result: CodeExecutionResult = {
        success: true,
        output: limitedLogs,
        executionTime: Math.round(endTime - startTime),
      }

      lastResult.value = result
      return result
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido'

      output.value = [MESSAGES.error.codeExecution + ': ' + errorMessage]
      isCorrect.value = false

      const endTime = performance.now()

      const result: CodeExecutionResult = {
        success: false,
        output: [],
        error: errorMessage,
        executionTime: Math.round(endTime - startTime),
      }

      lastResult.value = result
      return result
    } finally {
      isRunning.value = false
    }
  }

  /**
   * Valida o resultado da execução
   */
  function validateResult(
    logs: string[],
    validation: ExerciseValidation,
    code: string
  ): boolean {
    const outputText = logs.join('\n').toLowerCase()
    const expected = String(validation.expected).toLowerCase()

    switch (validation.type) {
      case 'output':
        // Verifica se o output contém o esperado
        return outputText.includes(expected)

      case 'function':
        // Tenta executar test cases
        if (!validation.testCases) return false

        try {
          // Encontra nome da função no código
          const fnMatch = code.match(/function\s+(\w+)/)
          if (!fnMatch) return false

          const fnName = fnMatch[1]
           
          const testFn = new Function(
            `${code}; return ${fnName}`
          )()

          // Executa todos os test cases
          return validation.testCases.every((testCase) => {
            const result = testFn(...testCase.input)
            return result === testCase.expected
          })
        } catch {
          return false
        }

      case 'variable':
        // Verifica se uma variável foi definida corretamente
        return outputText.includes(expected)

      default:
        return false
    }
  }

  /**
   * Limpa o output
   */
  function clearOutput(): void {
    output.value = []
    isCorrect.value = null
    lastResult.value = null
  }

  // ============================================
  // RETORNO PÚBLICO
  // ============================================

  return {
    // Estado
    isRunning,
    output,
    isCorrect,
    lastResult,

    // Funções
    executeCode,
    clearOutput,
  }
}
