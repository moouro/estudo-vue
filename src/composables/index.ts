/**
 * Barrel Export para Composables
 *
 * CONCEITO - Barrel Exports:
 * Um arquivo index que re-exporta todos os exports de um diretório.
 *
 * VANTAGENS:
 * 1. Imports mais limpos
 * 2. Facilita refatoração (muda em um lugar só)
 * 3. Controle do que é público
 *
 * ANTES:
 * import { useTheme } from '@/composables/useTheme'
 * import { useToast } from '@/composables/useToast'
 *
 * DEPOIS:
 * import { useTheme, useToast } from '@/composables'
 */

export { useTheme } from './useTheme'
export { useCodeExecution } from './useCodeExecution'
export { useNavigation } from './useNavigation'
export { useToast, TOAST_ICONS, type Toast, type ToastType } from './useToast'
export { useConfetti } from './useConfetti'
export {
  useKeyboardShortcuts,
  useSectionNavigation,
  useModalShortcuts,
  useCodeEditorShortcuts,
} from './useKeyboardShortcuts'
export { useFocusTrap } from './useFocusTrap'
