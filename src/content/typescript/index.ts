import type { Module } from '../../types'

export const typescriptModule: Module = {
  id: 'typescript',
  title: 'TypeScript Essencial',
  description: 'Adicione tipagem estática ao JavaScript para código mais seguro',
  icon: '🔷',
  sections: [
    {
      id: 'tipagem-basica',
      title: 'Tipagem Básica',
      description: 'Aprenda a adicionar tipos às suas variáveis e funções',
      content: [
        {
          id: '1-intro',
          type: 'text',
          content: `<h2>Por que TypeScript? 🔷</h2>
<p>TypeScript é JavaScript com <strong>tipos</strong>. Tipos ajudam a:</p>
<ul>
<li>Encontrar erros <strong>antes</strong> de executar o código</li>
<li>Melhorar autocomplete do editor</li>
<li>Documentar seu código automaticamente</li>
<li>Refatorar com segurança</li>
</ul>
<p><strong>Vue 3 é escrito em TypeScript!</strong> Aprender TS facilita muito o uso de Vue.</p>`,
        },
        {
          id: '1-tipos-primitivos',
          type: 'text',
          content: `<h3>Tipos Primitivos</h3>`,
        },
        {
          id: '1-tipos-code',
          type: 'code',
          content: `// String
let nome: string = "Ana"
nome = "Maria"  // ✅ OK
// nome = 123   // ❌ ERRO! number não é string

// Number
let idade: number = 25
let preco: number = 99.90
let negativo: number = -10

// Boolean
let ativo: boolean = true
let concluido: boolean = false

// Any (evite usar!)
let qualquerCoisa: any = "texto"
qualquerCoisa = 123        // Funciona mas perde a tipagem
qualquerCoisa = true       // TypeScript não te protege aqui

// Unknown (mais seguro que any)
let desconhecido: unknown = "valor"
// precisa verificar antes de usar
if (typeof desconhecido === "string") {
  console.log(desconhecido.toUpperCase()) // ✅ Seguro
}`,
        },
        {
          id: '1-arrays',
          type: 'text',
          content: `<h3>Arrays Tipados</h3>`,
        },
        {
          id: '1-arrays-code',
          type: 'example',
          content: `// Array de números
let numeros: number[] = [1, 2, 3, 4, 5]
numeros.push(6)        // ✅ OK
// numeros.push("7")   // ❌ ERRO!

// Array de strings
let nomes: string[] = ["Ana", "Bruno", "Carlos"]

// Sintaxe alternativa com Array<T>
let produtos: Array<string> = ["Mouse", "Teclado"]

// Array de objetos
let usuarios: { nome: string; idade: number }[] = [
  { nome: "Ana", idade: 25 },
  { nome: "Bruno", idade: 30 }
]

// Array com múltiplos tipos (union)
let misturado: (string | number)[] = ["Ana", 25, "Bruno", 30]`,
        },
        {
          id: '1-funcoes',
          type: 'text',
          content: `<h3>Tipando Funções</h3>
<p>Tipos em funções protegem contra erros nos parâmetros e retorno:</p>`,
        },
        {
          id: '1-funcoes-code',
          type: 'code',
          content: `// Parâmetros e retorno tipados
function somar(a: number, b: number): number {
  return a + b
}

somar(5, 3)        // ✅ OK = 8
// somar("5", 3)   // ❌ ERRO! string não é number

// Arrow function tipada
const multiplicar = (a: number, b: number): number => a * b

// Parâmetro opcional (?)
function saudar(nome: string, titulo?: string): string {
  return titulo ? \`\${titulo} \${nome}\` : nome
}

saudar("Ana")              // "Ana"
saudar("Ana", "Dra.")      // "Dra. Ana"

// Parâmetro com valor padrão
function criarUsuario(nome: string, ativo: boolean = true) {
  return { nome, ativo }
}

// Função sem retorno (void)
function log(mensagem: string): void {
  console.log(mensagem)
  // não retorna nada
}`,
        },
        {
          id: '1-tip',
          type: 'tip',
          content: `<strong>Inferência de Tipos:</strong> TypeScript muitas vezes <strong>infere</strong> (adivinha) o tipo automaticamente. Você não precisa escrever tipo em tudo!`,
        },
        {
          id: '1-inferencia',
          type: 'example',
          content: `// TypeScript infere que é number
let idade = 25  // let idade: number
idade = 30      // ✅ OK
// idade = "30" // ❌ ERRO!

// Infere o retorno da função
const dobrar = (n: number) => n * 2  // retorno inferido como number

// Quando especificar tipos?
// 1. Parâmetros de função: SEMPRE
// 2. Variáveis: quando não for óbvio
// 3. Retorno de função: opcional mas recomendado`,
        },
      ],
      exercises: [
        {
          id: 'ex-ts-1',
          title: 'Tipar Variáveis',
          description: 'Adicione tipos corretos às variáveis',
          initialCode: `// Adicione os tipos corretos
let produto = "Notebook"
let preco = 2500
let disponivel = true
let tags = ["eletrônicos", "computadores"]

console.log(typeof produto)
`,
          solution: `let produto: string = "Notebook"
let preco: number = 2500
let disponivel: boolean = true
let tags: string[] = ["eletrônicos", "computadores"]

console.log(typeof produto)`,
          hints: ['Use : tipo após o nome da variável', 'Arrays usam tipo[]'],
          validation: { type: 'output', expected: 'string' },
        },
        {
          id: 'ex-ts-2',
          title: 'Função Tipada',
          description: 'Crie função calcularDesconto com tipos',
          initialCode: `// Crie função calcularDesconto
// Parâmetros: valor (number), desconto (number)
// Retorno: number
// Calcula: valor - (valor * desconto / 100)

// function calcularDesconto...

console.log(calcularDesconto(100, 10)) // Deve ser 90
`,
          solution: `function calcularDesconto(valor: number, desconto: number): number {
  return valor - (valor * desconto / 100)
}

console.log(calcularDesconto(100, 10))`,
          hints: ['Tipos dos parâmetros: : number', 'Tipo do retorno: ): number'],
          validation: { type: 'output', expected: '90' },
        },
      ],
      project: {
        id: 'calculadora-tipada',
        title: 'Calculadora Tipada',
        description: 'Calculadora com todas as operações tipadas',
        objectives: [
          'Funções para +, -, *, / com tipos',
          'Validação de divisão por zero',
          'Retornos tipados',
        ],
        starterCode: `// Calculadora Tipada

const somar = // (a: number, b: number): number => ...
const subtrair = // ...
const multiplicar = // ...
const dividir = // ... (retornar null se divisor for 0)

console.log("5 + 3 =", somar(5, 3))
console.log("10 / 2 =", dividir(10, 2))
console.log("10 / 0 =", dividir(10, 0))
`,
        hints: [
          'Todas as funções recebem 2 numbers',
          'dividir retorna number | null',
          'Use if para checar divisão por zero',
        ],
        solution: `const somar = (a: number, b: number): number => a + b

const subtrair = (a: number, b: number): number => a - b

const multiplicar = (a: number, b: number): number => a * b

const dividir = (a: number, b: number): number | null => {
  if (b === 0) return null
  return a / b
}

console.log("5 + 3 =", somar(5, 3))
console.log("10 - 3 =", subtrair(10, 3))
console.log("4 * 5 =", multiplicar(4, 5))
console.log("10 / 2 =", dividir(10, 2))
console.log("10 / 0 =", dividir(10, 0))`,
      },
    },
    {
      id: 'interfaces',
      title: 'Interfaces e Types',
      description: 'Crie tipos personalizados para seus objetos',
      content: [
        {
          id: '2-interface',
          type: 'text',
          content: `<h2>Interfaces 🔷</h2>
<p>Interfaces definem a <strong>"forma" (shape)</strong> de um objeto:</p>`,
        },
        {
          id: '2-interface-code',
          type: 'code',
          content: `// Definir interface
interface Usuario {
  id: number
  nome: string
  email: string
  idade?: number      // opcional
  ativo: boolean
}

// Usar interface
const usuario: Usuario = {
  id: 1,
  nome: "João",
  email: "joao@email.com",
  ativo: true
  // idade é opcional, pode omitir
}

// Função que recebe interface
function exibirUsuario(user: Usuario): void {
  console.log(\`\${user.nome} - \${user.email}\`)
}

exibirUsuario(usuario)`,
        },
        {
          id: '2-readonly',
          type: 'text',
          content: `<h3>Propriedades Readonly</h3>
<p>Use <code>readonly</code> para propriedades que não devem mudar:</p>`,
        },
        {
          id: '2-readonly-code',
          type: 'example',
          content: `interface Config {
  readonly apiUrl: string
  readonly timeout: number
  retries: number  // pode mudar
}

const config: Config = {
  apiUrl: "https://api.exemplo.com",
  timeout: 5000,
  retries: 3
}

config.retries = 5        // ✅ OK
// config.apiUrl = "..."  // ❌ ERRO! é readonly`,
        },
        {
          id: '2-extends',
          type: 'text',
          content: `<h3>Estendendo Interfaces</h3>
<p>Interfaces podem herdar de outras:</p>`,
        },
        {
          id: '2-extends-code',
          type: 'code',
          content: `interface Pessoa {
  nome: string
  idade: number
}

// Funcionario herda tudo de Pessoa
interface Funcionario extends Pessoa {
  cargo: string
  salario: number
}

const func: Funcionario = {
  nome: "Ana",
  idade: 28,
  cargo: "Desenvolvedora",
  salario: 8000
}`,
        },
        {
          id: '2-type',
          type: 'text',
          content: `<h3>Type Aliases</h3>
<p><code>type</code> é mais flexível que interface:</p>`,
        },
        {
          id: '2-type-code',
          type: 'example',
          content: `// Type para primitivos
type ID = number | string

// Type para objetos (similar a interface)
type Produto = {
  nome: string
  preco: number
}

// Union types (OU)
type Status = "pendente" | "aprovado" | "rejeitado"

let status: Status = "pendente"    // ✅ OK
// status = "cancelado"            // ❌ ERRO! não está na union

// Type com intersection (&)
type Pessoa = { nome: string }
type Contato = { email: string }
type PessoaComContato = Pessoa & Contato

const p: PessoaComContato = {
  nome: "Ana",
  email: "ana@email.com"
}`,
        },
        {
          id: '2-quando-usar',
          type: 'tip',
          content: `<strong>Interface vs Type:</strong><br>
• Use <code>interface</code> para objetos que podem ser estendidos<br>
• Use <code>type</code> para unions, intersections e tipos complexos<br>
• <strong>Em Vue:</strong> Ambos funcionam! Use o que preferir.`,
        },
      ],
      exercises: [
        {
          id: 'ex-ts-3',
          title: 'Criar Interface Produto',
          description: 'Crie interface para produtos de e-commerce',
          initialCode: `// Crie interface Produto com:
// id: number
// nome: string
// preco: number
// categoria: string
// emEstoque: boolean

// interface Produto ...

const produto: Produto = {
  id: 1,
  nome: "Mouse",
  preco: 50,
  categoria: "eletrônicos",
  emEstoque: true
}

console.log(produto.nome)
`,
          solution: `interface Produto {
  id: number
  nome: string
  preco: number
  categoria: string
  emEstoque: boolean
}

const produto: Produto = {
  id: 1,
  nome: "Mouse",
  preco: 50,
  categoria: "eletrônicos",
  emEstoque: true
}

console.log(produto.nome)`,
          hints: ['Use interface NomeInterface { }', 'Cada propriedade: nome: tipo'],
          validation: { type: 'output', expected: 'Mouse' },
        },
        {
          id: 'ex-ts-4',
          title: 'Union Types',
          description: 'Crie type para status de pedido',
          initialCode: `// Crie type Status que aceita apenas:
// "pendente", "processando", "enviado", "entregue"

// type Status = ...

const status1: Status = "pendente"
const status2: Status = "entregue"

console.log(status1, status2)
`,
          solution: `type Status = "pendente" | "processando" | "enviado" | "entregue"

const status1: Status = "pendente"
const status2: Status = "entregue"

console.log(status1, status2)`,
          hints: ['Use | para separar opções', 'Strings entre aspas'],
          validation: { type: 'output', expected: 'pendente' },
        },
      ],
      project: {
        id: 'sistema-usuarios-tipado',
        title: 'Sistema de Usuários Tipado',
        description: 'CRUD de usuários com TypeScript',
        objectives: ['Interface User completa', 'Funções CRUD tipadas', 'Array tipado de usuários'],
        starterCode: `// Interface User
interface User {
  // Defina as propriedades
}

// Array de usuários
const usuarios: User[] = []

// Funções tipadas
const adicionarUsuario = (user: User): void => {
  // Implemente
}

const buscarPorId = (id: number): User | undefined => {
  // Implemente
}

// Teste
adicionarUsuario({ id: 1, nome: "Ana", email: "ana@email.com", ativo: true })
console.log(buscarPorId(1))
`,
        hints: [
          'User precisa: id, nome, email, ativo',
          'adicionarUsuario: push no array',
          'buscarPorId: use find()',
        ],
        solution: `interface User {
  id: number
  nome: string
  email: string
  ativo: boolean
}

const usuarios: User[] = []

const adicionarUsuario = (user: User): void => {
  usuarios.push(user)
  console.log(\`Usuário \${user.nome} adicionado!\`)
}

const buscarPorId = (id: number): User | undefined => {
  return usuarios.find(u => u.id === id)
}

const listarAtivos = (): User[] => {
  return usuarios.filter(u => u.ativo)
}

adicionarUsuario({ id: 1, nome: "Ana", email: "ana@email.com", ativo: true })
adicionarUsuario({ id: 2, nome: "Bruno", email: "bruno@email.com", ativo: false })
adicionarUsuario({ id: 3, nome: "Carlos", email: "carlos@email.com", ativo: true })

console.log("Buscar ID 2:", buscarPorId(2))
console.log("Usuários ativos:", listarAtivos())`,
      },
    },
    {
      id: 'tipos-avancados',
      title: 'Tipos Avançados',
      description: 'Generics, Utility Types e Type Guards',
      content: [
        {
          id: '3-generics',
          type: 'text',
          content: `<h2>Generics 🔷</h2>
<p>Generics criam componentes <strong>reutilizáveis</strong> que funcionam com vários tipos:</p>`,
        },
        {
          id: '3-generics-code',
          type: 'code',
          content: `// Função genérica
function primeiro<T>(array: T[]): T | undefined {
  return array[0]
}

const num = primeiro([1, 2, 3])        // T = number
const str = primeiro(["a", "b", "c"])  // T = string

// Interface genérica
interface Resposta<T> {
  dados: T
  sucesso: boolean
  mensagem: string
}

const respUsuario: Resposta<{ nome: string }> = {
  dados: { nome: "Ana" },
  sucesso: true,
  mensagem: "OK"
}

const respNumeros: Resposta<number[]> = {
  dados: [1, 2, 3],
  sucesso: true,
  mensagem: "OK"
}`,
        },
        {
          id: '3-utility',
          type: 'text',
          content: `<h3>Utility Types</h3>
<p>TypeScript tem tipos úteis prontos:</p>`,
        },
        {
          id: '3-utility-code',
          type: 'example',
          content: `interface Usuario {
  id: number
  nome: string
  email: string
  senha: string
}

// Partial<T> - todas as propriedades opcionais
type UsuarioParcial = Partial<Usuario>
const atualizar: UsuarioParcial = { email: "novo@email.com" }

// Pick<T, K> - seleciona propriedades
type UsuarioPublico = Pick<Usuario, "id" | "nome" | "email">
// Sem senha!

// Omit<T, K> - remove propriedades
type UsuarioSemSenha = Omit<Usuario, "senha">

// Readonly<T> - tudo readonly
type UsuarioReadonly = Readonly<Usuario>

// Record<K, T> - objeto com chaves do tipo K e valores do tipo T
type UsuariosPorId = Record<number, Usuario>
const users: UsuariosPorId = {
  1: { id: 1, nome: "Ana", email: "ana@email.com", senha: "123" },
  2: { id: 2, nome: "Bruno", email: "bruno@email.com", senha: "456" }
}`,
        },
        {
          id: '3-type-guards',
          type: 'text',
          content: `<h3>Type Guards</h3>
<p>Verificações que refinam tipos:</p>`,
        },
        {
          id: '3-type-guards-code',
          type: 'code',
          content: `// typeof guard
function processar(valor: string | number) {
  if (typeof valor === "string") {
    return valor.toUpperCase()  // TS sabe que é string aqui
  } else {
    return valor * 2            // TS sabe que é number aqui
  }
}

// instanceof guard
class Cachorro {
  latir() { console.log("Au au!") }
}

class Gato {
  miar() { console.log("Miau!") }
}

function fazerBarulho(animal: Cachorro | Gato) {
  if (animal instanceof Cachorro) {
    animal.latir()
  } else {
    animal.miar()
  }
}

// in guard (verificar propriedade)
interface Carro {
  dirigir(): void
}

interface Barco {
  navegar(): void
}

function mover(veiculo: Carro | Barco) {
  if ("dirigir" in veiculo) {
    veiculo.dirigir()
  } else {
    veiculo.navegar()
  }
}`,
        },
        {
          id: '3-tip',
          type: 'tip',
          content: `<strong>Em Vue 3:</strong> Você usará Generics constantemente! Componentes Vue aceitam Props tipadas com generics.`,
        },
      ],
      exercises: [
        {
          id: 'ex-ts-5',
          title: 'Função Genérica',
          description: 'Crie função ultimo<T> genérica',
          initialCode: `// Crie função que retorna último elemento do array
// Deve funcionar com qualquer tipo

// function ultimo<T>...

console.log(ultimo([1, 2, 3]))           // 3
console.log(ultimo(["a", "b", "c"]))     // "c"
`,
          solution: `function ultimo<T>(array: T[]): T | undefined {
  return array[array.length - 1]
}

console.log(ultimo([1, 2, 3]))
console.log(ultimo(["a", "b", "c"]))`,
          hints: ['Use <T> após nome da função', 'Parâmetro: array: T[]', 'Retorno: T | undefined'],
          validation: { type: 'output', expected: '3' },
        },
        {
          id: 'ex-ts-6',
          title: 'Utility Types',
          description: 'Use Omit para criar tipo sem propriedade',
          initialCode: `interface Produto {
  id: number
  nome: string
  preco: number
  descricao: string
}

// Use Omit para criar ProdutoBasico sem descricao
// type ProdutoBasico = ...

const prod: ProdutoBasico = {
  id: 1,
  nome: "Mouse",
  preco: 50
}

console.log(prod.nome)
`,
          solution: `interface Produto {
  id: number
  nome: string
  preco: number
  descricao: string
}

type ProdutoBasico = Omit<Produto, "descricao">

const prod: ProdutoBasico = {
  id: 1,
  nome: "Mouse",
  preco: 50
}

console.log(prod.nome)`,
          hints: ['Omit<Tipo, "propriedade">', 'Remove propriedades especificadas'],
          validation: { type: 'output', expected: 'Mouse' },
        },
      ],
      project: {
        id: 'api-generica',
        title: 'API Genérica com TypeScript',
        description: 'Sistema de API com respostas genéricas',
        objectives: [
          'Interface Resposta<T> genérica',
          'Funções para diferentes tipos de dados',
          'Tratamento de erros tipado',
        ],
        starterCode: `// Interface genérica para respostas
interface Resposta<T> {
  // Defina: dados, sucesso, erro?
}

// Simular buscar usuário
interface User {
  id: number
  nome: string
}

const buscarUsuario = async (id: number): Promise<Resposta<User>> => {
  // Implemente
}

// Simular buscar lista
const buscarLista = async (): Promise<Resposta<User[]>> => {
  // Implemente
}

buscarUsuario(1).then(resp => console.log(resp))
`,
        hints: [
          'Resposta<T> { dados: T; sucesso: boolean; erro?: string }',
          'Use Promise<Resposta<T>>',
          'Simule com setTimeout',
        ],
        solution: `interface Resposta<T> {
  dados: T | null
  sucesso: boolean
  erro?: string
}

interface User {
  id: number
  nome: string
  email: string
}

const buscarUsuario = async (id: number): Promise<Resposta<User>> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (id === 1) {
        resolve({
          dados: { id: 1, nome: "Ana", email: "ana@email.com" },
          sucesso: true
        })
      } else {
        resolve({
          dados: null,
          sucesso: false,
          erro: "Usuário não encontrado"
        })
      }
    }, 1000)
  })
}

const buscarLista = async (): Promise<Resposta<User[]>> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        dados: [
          { id: 1, nome: "Ana", email: "ana@email.com" },
          { id: 2, nome: "Bruno", email: "bruno@email.com" }
        ],
        sucesso: true
      })
    }, 1000)
  })
}

console.log("Buscando usuário...")
buscarUsuario(1).then(resp => {
  if (resp.sucesso) {
    console.log("Usuário:", resp.dados)
  } else {
    console.log("Erro:", resp.erro)
  }
})`,
      },
    },
  ],
  quiz: {
    id: 'quiz-typescript',
    title: 'Quiz: TypeScript Essencial',
    passingScore: 70,
    questions: [
      {
        id: 'q1',
        question: 'Como declaramos uma variável string em TypeScript?',
        options: [
          'let nome = "Ana"',
          'let nome: string = "Ana"',
          'string nome = "Ana"',
          'var nome as string = "Ana"',
        ],
        correctAnswer: 1,
        explanation: 'Em TypeScript, usamos : tipo após o nome da variável.',
      },
      {
        id: 'q2',
        question: 'Qual a diferença entre interface e type?',
        options: [
          'Não há diferença',
          'interface é para objetos, type para primitivos',
          'interface pode ser estendida facilmente',
          'type é mais flexível, permite unions',
        ],
        correctAnswer: 3,
        explanation:
          'Type é mais flexível (unions, intersections). Interface pode ser estendida. Ambos funcionam para objetos.',
      },
      {
        id: 'q3',
        question: 'O que são Generics?',
        options: [
          'Tipos genéricos que funcionam com vários tipos',
          'Funções sem tipos',
          'Interfaces opcionais',
          'Classes abstratas',
        ],
        correctAnswer: 0,
        explanation:
          'Generics (<T>) permitem criar código reutilizável que funciona com vários tipos.',
      },
      {
        id: 'q4',
        question: 'O que faz Partial<T>?',
        options: [
          'Remove propriedades',
          'Torna todas as propriedades opcionais',
          'Torna readonly',
          'Seleciona propriedades',
        ],
        correctAnswer: 1,
        explanation: 'Partial<T> torna todas as propriedades do tipo T opcionais.',
      },
      {
        id: 'q5',
        question: 'Quando usar readonly?',
        options: [
          'Para variáveis mutáveis',
          'Para propriedades que não devem mudar',
          'Para funções',
          'Para arrays dinâmicos',
        ],
        correctAnswer: 1,
        explanation: 'readonly impede modificação de propriedades após inicialização.',
      },
    ],
  },
}
