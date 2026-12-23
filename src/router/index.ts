import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomeView.vue'),
  },
  {
    path: '/pre-requisitos',
    name: 'Prerequisites',
    component: () => import('../views/PrerequisitesView.vue'),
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
  // Redirects de URLs legadas de JavaScript e TypeScript para /pre-requisitos
  {
    path: '/modulo/javascript',
    redirect: '/pre-requisitos',
  },
  {
    path: '/modulo/javascript/:pathMatch(.*)*',
    redirect: '/pre-requisitos',
  },
  {
    path: '/modulo/typescript',
    redirect: '/pre-requisitos',
  },
  {
    path: '/modulo/typescript/:pathMatch(.*)*',
    redirect: '/pre-requisitos',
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
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0, left: 0, behavior: 'instant' as ScrollBehavior }
  },
})

router.afterEach(() => {
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }
})

export default router
