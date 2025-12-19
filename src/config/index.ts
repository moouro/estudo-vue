/**
 * Arquivo de índice para configurações
 *
 * CONCEITO - Barrel Exports:
 * Este arquivo re-exporta tudo de um diretório,
 * permitindo imports mais limpos.
 *
 * ANTES:
 * import { MODULES_CONFIG } from '@config/modules'
 * import { STORAGE_KEYS } from '@config/constants'
 *
 * DEPOIS:
 * import { MODULES_CONFIG, STORAGE_KEYS } from '@config'
 */

export * from './modules'
export * from './constants'
