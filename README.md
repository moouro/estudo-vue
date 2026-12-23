# Vue na Prática

Plataforma pessoal de estudos de Vue 3, em português: lições curtas, exercícios no editor e projetos por seção, com progresso salvo no navegador. Sem conta e sem servidor.

## Sobre o Projeto

Grade exclusivamente Vue 3 para quem já tem base sólida em HTML, CSS, JavaScript e TypeScript:

- 2 módulos (Vue 3 Fundamentos e Ecossistema Vue), 18 seções, 54 exercícios e 18 projetos
- Exercícios no navegador com editor de código e validação imediata
- Quizzes por módulo
- Progresso salvo localmente no navegador (exportável e importável em JSON)
- Tema claro e escuro com preferência salva

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Propósito |
|------------|-----------|
| **Vue 3** | Framework JavaScript progressivo |
| **TypeScript** | Tipagem estática |
| **Vite** | Build tool e dev server |
| **Pinia** | Gerenciamento de estado |
| **Vue Router** | Roteamento SPA |
| **VueUse** | Composables utilitários |
| **Vitest** | Framework de testes |
| **ESLint** | Linting de código |
| **Prettier** | Formatação de código |

## 📁 Estrutura do Projeto

```
src/
├── assets/           # CSS e recursos estáticos
├── components/       # Componentes Vue
│   ├── common/       # Componentes reutilizáveis (Toast, Breadcrumb)
│   ├── editor/       # Editor de código
│   ├── layout/       # Layout (Header, Sidebar)
│   └── lesson/       # Componentes de lição
├── composables/      # 🆕 Lógica reutilizável (useTheme, useToast)
├── config/           # 🆕 Configurações centralizadas
├── content/          # Conteúdo dos módulos
├── router/           # Configuração de rotas
├── stores/           # Pinia stores
├── types/            # Tipos TypeScript
├── utils/            # 🆕 Funções utilitárias
├── views/            # Páginas/Views
└── __tests__/        # 🆕 Testes automatizados
```

## 🎯 Objetivo de Aprendizado

Como desenvolvedor com domínio em HTML e CSS, este projeto serve como base para:

1. **Solidificar JavaScript moderno** (ES6+, async/await, array methods)
2. **Dominar TypeScript** (types, interfaces, generics)
3. **Aprender Vue 3** (Composition API, reatividade)
4. **Conhecer o ecossistema** (Pinia, Vue Router, Vite)
5. **Aplicar boas práticas** (testes, lint, type-checking)

## 📜 Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `pnpm dev` | Inicia servidor de desenvolvimento |
| `pnpm build` | Gera build de produção |
| `pnpm preview` | Visualiza build de produção |
| `pnpm test` | Executa testes |
| `pnpm test:ui` | Testes com interface gráfica |
| `pnpm test:coverage` | Testes com cobertura |
| `pnpm lint` | Verifica e corrige erros de lint |
| `pnpm format` | Formata código com Prettier |
| `pnpm type-check` | Verifica tipos TypeScript |

## 📖 Conceitos Importantes

### Composables (src/composables/)
Funções reutilizáveis que encapsulam lógica reativa:
- `useTheme` - Gerencia tema claro/escuro
- `useCodeExecution` - Executa código de forma segura
- `useNavigation` - Navegação entre seções
- `useToast` - Sistema de notificações

### Configuração Centralizada (src/config/)
Evita duplicação de dados e "números mágicos":
- `modules.ts` - Dados dos módulos
- `constants.ts` - Constantes da aplicação

### Tipos TypeScript (src/types/)
Tipagem forte para toda a aplicação, incluindo:
- Interfaces de dados
- Types de configuração
- Enums e unions

### Testes (src/__tests__/)
Exemplos de testes com Vitest:
- Testes de stores
- Testes de funções utilitárias

## 🎨 Tema Claro/Escuro

A aplicação suporta tema claro e escuro:
- Toggle no header
- Preferência salva no localStorage
- Detecta preferência do sistema

## 📚 Módulos do Curso

### 1. JavaScript Fundamentos 🟨 (8 Seções)
- ✅ Variáveis e Tipos de Dados
- ✅ Operadores e Condicionais
- ✅ Loops e Arrays
- ✅ **Funções** (declaração, arrow functions, callbacks)
- ✅ **Objetos** (propriedades, métodos, this)
- ✅ **Métodos de Array** (map, filter, reduce, find)
- ✅ **ES6+ Moderno** (destructuring, spread, template literals)
- ✅ **Async/Await** (Promises, fetch, APIs)

### 2. TypeScript Essencial 🔷 (3 Seções)
- ✅ Tipagem Básica (primitivos, arrays, funções)
- ✅ Interfaces e Types (readonly, extends, unions)
- ✅ Tipos Avançados (generics, utility types, type guards)

### 3. Vue 3 Fundamentos 💚
- Composition API
- Reatividade
- Componentes

### 4. Ecossistema Vue 🌐
- Vue Router
- Pinia
- Testes

## 🎓 Progresso de Aprendizado

### ✅ Concluído
- ✅ **JavaScript**: 8 seções completas (2098 linhas)
- ✅ **TypeScript**: 3 seções expandidas (768 linhas)
- ✅ **Setup**: Vite + Vue 3 + TypeScript + Pinia
- ✅ **Testes**: 32 testes automatizados com Vitest
- ✅ **Qualidade**: ESLint + Prettier + Type checking

### 🔄 Em Progresso
- 🔄 **Vue 3 Fundamentos**: Composition API
- 🔄 **Vue Router**: Navegação SPA
- 🔄 **Pinia**: State management

### 📅 Próximos Passos
- [ ] Completar módulo Vue 3 Fundamentos
- [ ] Estudar Ecossistema Vue
- [ ] Implementar projetos avançados
- [ ] Explorar Vue composables customizados

## 📊 Estatísticas do Projeto

- **Linhas de código JavaScript:** 2098 linhas
- **Linhas de código TypeScript:** 768 linhas
- **Total de Seções:** 11 seções completas
- **Exercícios:** 30+ exercícios práticos
- **Projetos:** 11 projetos práticos
- **Quizzes:** 15 perguntas
- **Testes:** 32 testes passando

## 🔍 Notas de Desenvolvimento

### Arquitetura
- **Composables** para lógica reutilizável
- **Configuração centralizada** para evitar duplicação
- **TypeScript strict mode** para segurança de tipos
- **Testes unitários** para validação contínua

### Destaques Técnicos
- 📦 **Vite** com hot reload instantâneo
- 🎯 **Path aliases** (@/, @components, @stores)
- 🧪 **Vitest** com UI e coverage
- 🎨 **CSS moderno** com variáveis e temas
- 💾 **localStorage** para persistência de progresso

---

**Projeto privado de estudos** · Desenvolvido com 💚 Vue.js
