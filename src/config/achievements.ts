/**
 * Definições de Conquistas (Achievements)
 *
 * Cada conquista referencia um ícone único do conjunto AppIcon.
 */
import type { AchievementDefinition } from '@/types'

/**
 * Lista de todas as conquistas disponíveis
 */
export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'primeiro-passo',
    title: 'Primeiro Passo',
    description: 'Complete sua primeira seção',
    icon: 'flag',
    category: 'progress',
    points: 10,
  },
  {
    id: 'maratonista',
    title: 'Maratonista',
    description: 'Complete um módulo inteiro',
    icon: 'award',
    category: 'completion',
    points: 50,
  },
  {
    id: 'perfeccionista',
    title: 'Perfeccionista',
    description: 'Consiga 100% em um quiz',
    icon: 'star',
    category: 'mastery',
    points: 30,
  },
  {
    id: 'dedicado',
    title: 'Dedicado',
    description: 'Complete todos os exercícios de uma seção',
    icon: 'target',
    category: 'consistency',
    points: 20,
  },
  {
    id: 'expert',
    title: 'Expert Vue',
    description: 'Complete todos os módulos Vue',
    icon: 'graduation-cap',
    category: 'completion',
    points: 100,
  },
  {
    id: 'vue-iniciante',
    title: 'Vue Iniciante',
    description: 'Complete o módulo de Vue 3 Fundamentos',
    icon: 'layers',
    category: 'progress',
    points: 25,
  },
  {
    id: 'vue-avancado',
    title: 'Vue Avançado',
    description: 'Complete o módulo de Ecossistema Vue',
    icon: 'compass',
    category: 'progress',
    points: 25,
  },
  {
    id: 'quiz-master',
    title: 'Quiz Master',
    description: 'Passe em todos os quizzes',
    icon: 'check-circle',
    category: 'mastery',
    points: 40,
  },
  {
    id: 'rapido-aprendiz',
    title: 'Rápido Aprendiz',
    description: 'Complete 5 exercícios sem erros',
    icon: 'zap',
    category: 'mastery',
    points: 15,
  },
  {
    id: 'persistente',
    title: 'Persistente',
    description: 'Estude por 3 dias consecutivos',
    icon: 'flame',
    category: 'consistency',
    points: 20,
  },
]

/**
 * Obtém uma conquista pelo ID
 */
export function getAchievementById(id: string): AchievementDefinition | undefined {
  return ACHIEVEMENTS.find((a) => a.id === id)
}

/**
 * Calcula total de pontos de conquistas
 */
export function calculateTotalPoints(achievements: string[]): number {
  return achievements.reduce((total, id) => {
    const achievement = getAchievementById(id)
    return total + (achievement?.points || 0)
  }, 0)
}
