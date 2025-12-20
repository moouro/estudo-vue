import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomeView.vue'),
  },
  {
    path: '/conquistas',
    name: 'Achievements',
    component: () => import('../views/AchievementsView.vue'),
  },
  {
    path: '/pratica',
    name: 'Practice',
    component: () => import('../views/PracticeView.vue'),
  },
  {
    path: '/modulo/:moduleId',
    name: 'Module',
    component: () => import('../views/ModuleView.vue'),
    children: [
      {
        path: 'secao/:sectionId',
        name: 'Section',
        component: () => import('../views/SectionView.vue'),
      },
      {
        path: 'quiz',
        name: 'Quiz',
        component: () => import('../views/QuizView.vue'),
      },
      {
        path: 'projeto/:projectId',
        name: 'Project',
        component: () => import('../views/ProjectView.vue'),
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
