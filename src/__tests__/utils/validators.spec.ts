/**
 * Testes das funções de validação
 */

import { describe, it, expect } from 'vitest'
import {
  isString,
  isNumber,
  isEmpty,
  isValidEmail,
  hasMinLength,
  isInRange,
  isValidModuleId,
} from '@/utils/validators'

describe('validators', () => {
  /**
   * Type Guards
   */
  describe('type guards', () => {
    it('isString deve identificar strings', () => {
      expect(isString('hello')).toBe(true)
      expect(isString('')).toBe(true)
      expect(isString(123)).toBe(false)
      expect(isString(null)).toBe(false)
    })

    it('isNumber deve identificar números válidos', () => {
      expect(isNumber(123)).toBe(true)
      expect(isNumber(0)).toBe(true)
      expect(isNumber(-5.5)).toBe(true)
      expect(isNumber(NaN)).toBe(false)
      expect(isNumber('123')).toBe(false)
    })
  })

  /**
   * isEmpty
   */
  describe('isEmpty', () => {
    it('deve retornar true para valores vazios', () => {
      expect(isEmpty(null)).toBe(true)
      expect(isEmpty(undefined)).toBe(true)
      expect(isEmpty('')).toBe(true)
      expect(isEmpty('   ')).toBe(true)
      expect(isEmpty([])).toBe(true)
      expect(isEmpty({})).toBe(true)
    })

    it('deve retornar false para valores não vazios', () => {
      expect(isEmpty('texto')).toBe(false)
      expect(isEmpty([1, 2, 3])).toBe(false)
      expect(isEmpty({ a: 1 })).toBe(false)
      expect(isEmpty(0)).toBe(false)
    })
  })

  /**
   * Validação de email
   */
  describe('isValidEmail', () => {
    it('deve validar emails corretos', () => {
      expect(isValidEmail('user@example.com')).toBe(true)
      expect(isValidEmail('user.name@domain.co')).toBe(true)
    })

    it('deve rejeitar emails inválidos', () => {
      expect(isValidEmail('invalid')).toBe(false)
      expect(isValidEmail('user@')).toBe(false)
      expect(isValidEmail('@domain.com')).toBe(false)
    })
  })

  /**
   * Validação de tamanho
   */
  describe('hasMinLength', () => {
    it('deve verificar tamanho mínimo', () => {
      expect(hasMinLength('hello', 3)).toBe(true)
      expect(hasMinLength('hi', 3)).toBe(false)
      expect(hasMinLength('abc', 3)).toBe(true)
    })
  })

  /**
   * Validação de range
   */
  describe('isInRange', () => {
    it('deve verificar se número está no range', () => {
      expect(isInRange(5, 1, 10)).toBe(true)
      expect(isInRange(1, 1, 10)).toBe(true)
      expect(isInRange(10, 1, 10)).toBe(true)
      expect(isInRange(0, 1, 10)).toBe(false)
      expect(isInRange(11, 1, 10)).toBe(false)
    })
  })

  /**
   * Validação de módulos
   */
  describe('isValidModuleId', () => {
    it('deve validar apenas IDs de módulos Vue', () => {
      expect(isValidModuleId('vue-basics')).toBe(true)
      expect(isValidModuleId('vue-ecosystem')).toBe(true)
    })

    it('deve rejeitar módulos removidos (JS/TS) e IDs inválidos', () => {
      expect(isValidModuleId('javascript')).toBe(false)
      expect(isValidModuleId('typescript')).toBe(false)
      expect(isValidModuleId('python')).toBe(false)
      expect(isValidModuleId('')).toBe(false)
      expect(isValidModuleId('VUE-BASICS')).toBe(false)
    })
  })
})
