# 🚀 Vue Learning Platform

Plataforma interativa para aprender JavaScript, TypeScript e Vue.js do zero ao avançado.

## 📋 Sobre o Projeto

Este projeto foi criado para ensinar as tecnologias do ecossistema JavaScript/Vue de forma prática e progressiva. A plataforma oferece:

- 📚 **4 Módulos** de aprendizado
- ✏️ **Exercícios interativos** com editor de código
- 🎯 **Projetos práticos** em cada seção
- 📋 **Quizzes** para testar conhecimentos
- 📊 **Tracking de progresso** com persistência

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

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+
- pnpm (ou npm/yarn)

### Instalação

```bash
# Clone o repositório
git clone <url-do-repo>
cd vue-learning-platform

# Instale as dependências
pnpm install

# Execute em modo desenvolvimento
pnpm dev
```

A aplicação estará disponível em `http://localhost:3000`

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

## 🚀 Deploy

### Vercel (Recomendado)

1. **Push para GitHub:**
```bash
git add .
git commit -m "Plataforma de aprendizado completa"
git push origin main
```

2. **Deploy na Vercel:**
   - Acesse [vercel.com](https://vercel.com)
   - Importe seu repositório GitHub
   - Vercel detecta automaticamente Vite
   - Deploy automático a cada push!

**Ou via CLI:**
```bash
npm i -g vercel
vercel
```

### Outras Opções

**Netlify:**
```bash
pnpm build
# Arraste pasta dist/ para netlify.com
```

**Cloudflare Pages:**
- Build command: `pnpm build`
- Output directory: `dist`

**GitHub Pages:**
```bash
pnpm build
# Configure GitHub Pages para servir pasta dist/
```

## 📊 Estatísticas do Projeto

- **Linhas de código JavaScript:** 2098 linhas
- **Linhas de código TypeScript:** 768 linhas
- **Total de Seções:** 11 seções completas
- **Exercícios:** 30+ exercícios práticos
- **Projetos:** 11 projetos práticos
- **Quizzes:** 15 perguntas
- **Testes:** 32 testes passando

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto é para fins educacionais.

---

Feito com 💚 para aprender Vue.js
