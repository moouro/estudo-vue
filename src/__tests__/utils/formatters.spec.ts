/**
 * Testes das funções de formatação
 *
 * Funções puras são as mais fáceis de testar porque:
 * - Não têm efeitos colaterais
 * - Sempre retornam o mesmo resultado para as mesmas entradas
 * - Não dependem de estado externo
 */

import { describe, it, expect } from 'vitest'
import {
  formatPercent,
  truncateText,
  capitalize,
  slugify,
  formatDuration,
} from '@/utils/formatters'

describe('formatters', () => {
  /**
   * Testes de formatPercent
   */
  describe('formatPercent', () => {
    it('deve formatar número inteiro com %', () => {
      expect(formatPercent(75)).toBe('75%')
    })

    it('deve arredondar decimais', () => {
      expect(formatPercent(33.333)).toBe('33%')
      expect(formatPercent(66.666)).toBe('67%')
    })

    it('deve lidar com 0 e 100', () => {
      expect(formatPercent(0)).toBe('0%')
      expect(formatPercent(100)).toBe('100%')
    })
  })

  /**
   * Testes de truncateText
   */
  describe('truncateText', () => {
    it('deve truncar texto longo', () => {
      const text = 'Texto muito longo aqui'
      expect(truncateText(text, 10)).toBe('Texto muit...')
    })

    it('não deve truncar texto curto', () => {
      const text = 'Curto'
      expect(truncateText(text, 10)).toBe('Curto')
    })

    it('deve lidar com texto vazio', () => {
      expect(truncateText('', 10)).toBe('')
    })
  })

  /**
   * Testes de capitalize
   */
  describe('capitalize', () => {
    it('deve capitalizar primeira letra', () => {
      expect(capitalize('javascript')).toBe('Javascript')
    })

    it('deve manter resto em lowercase', () => {
      expect(capitalize('jAVASCRIPT')).toBe('JAVASCRIPT')
    })

    it('deve lidar com string vazia', () => {
      expect(capitalize('')).toBe('')
    })
  })

  /**
   * Testes de slugify
   */
  describe('slugify', () => {
    it('deve converter para slug', () => {
      expect(slugify('Variáveis e Tipos')).toBe('variaveis-e-tipos')
    })

    it('deve remover acentos', () => {
      expect(slugify('Programação')).toBe('programacao')
    })

    it('deve substituir espaços por hífens', () => {
      expect(slugify('Vue 3 Basics')).toBe('vue-3-basics')
    })
  })

  /**
   * Testes de formatDuration
   */
  describe('formatDuration', () => {
    it('deve formatar segundos', () => {
      expect(formatDuration(5000)).toBe('5s')
    })

    it('deve formatar minutos e segundos', () => {
      expect(formatDuration(65000)).toBe('1m 5s')
    })

    it('deve formatar horas e minutos', () => {
      expect(formatDuration(3660000)).toBe('1h 1m')
    })
  })
})
