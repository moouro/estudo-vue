import type { Module } from '../../types'

export const javascriptModule: Module = {
  id: 'javascript',
  title: 'JavaScript Fundamentos',
  description: 'Domine os fundamentos da linguagem mais popular da web',
  icon: '🟨',
  sections: [
    // SEÇÃO 1: Variáveis e Tipos
    {
      id: 'variaveis-tipos',
      title: 'Variáveis e Tipos de Dados',
      description: 'Aprenda a armazenar e manipular diferentes tipos de informações',
      content: [
        {
          id: '1-intro',
          type: 'text',
          content: `<h2>O que são Variáveis?</h2>
<p>Variáveis são como <strong>caixas</strong> onde guardamos informações para usar depois. Imagine que você tem várias caixas etiquetadas em casa: uma para guardar documentos, outra para fotos, outra para dinheiro. Em JavaScript, fazemos a mesma coisa!</p>`,
        },
        {
          id: '1-declaracao',
          type: 'text',
          content: `<h3>Declarando Variáveis</h3>
<p>Em JavaScript moderno, usamos duas palavras-chave principais:</p>
<ul>
<li><code>let</code> - para valores que podem mudar</li>
<li><code>const</code> - para valores que NÃO mudam (constantes)</li>
</ul>`,
        },
        {
          id: '1-exemplo-let',
          type: 'example',
          content: `// Usando let - o valor pode ser alterado
let idade = 25
idade = 26 // OK! Podemos mudar

// Usando const - o valor NÃO pode ser alterado
const nome = "Maria"
// nome = "João" // ERRO! Não pode mudar uma const`,
        },
        {
          id: '1-tip-const',
          type: 'tip',
          content: `<strong>Dica de Ouro:</strong> Sempre comece usando <code>const</code>. Só mude para <code>let</code> se você realmente precisar alterar o valor depois.`,
        },
        {
          id: '1-tipos',
          type: 'text',
          content: `<h3>Tipos de Dados</h3>
<p>JavaScript tem diferentes tipos de dados. Os principais são:</p>`,
        },
        {
          id: '1-tipos-code',
          type: 'code',
          content: `// String (texto) - sempre entre aspas
const nome = "João"
const cidade = 'São Paulo'

// Number (número) - inteiros ou decimais
const idade = 30
const altura = 1.75
const temperatura = -5

// Boolean (verdadeiro/falso)
const maiorDeIdade = true
const estudante = false

// Undefined (não definido)
let endereco // valor é undefined

// Null (vazio intencionalmente)
const emprego = null`,
        },
        {
          id: '1-typeof',
          type: 'text',
          content: `<h3>Descobrindo o Tipo</h3>
<p>Use <code>typeof</code> para descobrir o tipo de uma variável:</p>`,
        },
        {
          id: '1-typeof-code',
          type: 'example',
          content: `const nome = "Ana"
const idade = 28
const ativo = true

console.log(typeof nome)   // "string"
console.log(typeof idade)  // "number"
console.log(typeof ativo)  // "boolean"`,
        },
        {
          id: '1-warning',
          type: 'warning',
          content: `<strong>Cuidado com var!</strong> Você pode encontrar <code>var</code> em códigos antigos. Evite usar! Prefira sempre <code>let</code> e <code>const</code> que são mais seguros.`,
        },
      ],
      exercises: [
        {
          id: 'ex-1-1',
          title: 'Criando Variáveis',
          description: 'Crie variáveis para armazenar seu nome e idade, depois mostre no console.',
          initialCode: `// Crie uma constante chamada "meuNome" com seu nome
// Crie uma variável chamada "minhaIdade" com sua idade
// Use console.log para mostrar as duas

`,
          solution: `const meuNome = "Seu Nome"
const minhaIdade = 25
console.log(meuNome)
console.log(minhaIdade)`,
          hints: [
            'Use const para o nome pois nomes não costumam mudar',
            'Use console.log() para mostrar valores no console',
          ],
          validation: {
            type: 'output',
            expected: 'console.log',
          },
        },
        {
          id: 'ex-1-2',
          title: 'Identificando Tipos',
          description: 'Use typeof para descobrir e mostrar o tipo de cada variável.',
          initialCode: `const produto = "Notebook"
const preco = 2500
const disponivel = true

// Mostre o tipo de cada variável usando typeof
// console.log(typeof variavel)

`,
          solution: `const produto = "Notebook"
const preco = 2500
const disponivel = true

console.log(typeof produto)
console.log(typeof preco)
console.log(typeof disponivel)`,
          hints: [
            'typeof retorna uma string com o nome do tipo',
            'Coloque typeof antes da variável',
          ],
          validation: {
            type: 'output',
            expected: 'string',
          },
        },
      ],
      project: {
        id: 'calculadora-simples',
        title: 'Calculadora Simples',
        description: 'Crie uma calculadora básica que soma dois números',
        objectives: [
          'Criar variáveis para guardar números',
          'Realizar operação de soma',
          'Mostrar o resultado no console',
        ],
        starterCode: `// Calculadora Simples
// 1. Crie duas constantes: numero1 e numero2
// 2. Crie uma constante "soma" com a soma dos dois
// 3. Mostre o resultado no console

`,
        hints: [
          'Use const para criar as variáveis',
          'Para somar, use o operador +',
          'Use console.log() para mostrar o resultado',
        ],
        solution: `const numero1 = 10
const numero2 = 5
const soma = numero1 + numero2
console.log("A soma é:", soma)`,
      },
    },
    // SEÇÃO 2: Operadores e Condicionais
    {
      id: 'operadores-condicionais',
      title: 'Operadores e Condicionais',
      description: 'Aprenda a fazer cálculos e tomar decisões no código',
      content: [
        {
          id: '2-intro',
          type: 'text',
          content: `<h2>Operadores Aritméticos</h2>
<p>Use operadores para fazer cálculos matemáticos:</p>`,
        },
        {
          id: '2-aritmeticos',
          type: 'code',
          content: `const a = 10
const b = 3

console.log(a + b)  // 13 (soma)
console.log(a - b)  // 7  (subtração)
console.log(a * b)  // 30 (multiplicação)
console.log(a / b)  // 3.33... (divisão)
console.log(a % b)  // 1  (resto da divisão)
console.log(a ** b) // 1000 (potência: 10³)`,
        },
        {
          id: '2-comparacao',
          type: 'text',
          content: `<h2>Operadores de Comparação</h2>
<p>Compare valores e receba <code>true</code> ou <code>false</code>:</p>`,
        },
        {
          id: '2-comparacao-code',
          type: 'code',
          content: `const idade = 18

console.log(idade > 17)   // true  (maior que)
console.log(idade < 21)   // true  (menor que)
console.log(idade >= 18)  // true  (maior ou igual)
console.log(idade <= 18)  // true  (menor ou igual)
console.log(idade === 18) // true  (igual - use sempre ===)
console.log(idade !== 20) // true  (diferente)`,
        },
        {
          id: '2-tip-igual',
          type: 'tip',
          content: `<strong>Use sempre ===</strong> para comparar igualdade! O operador == pode dar resultados inesperados.`,
        },
        {
          id: '2-if',
          type: 'text',
          content: `<h2>Condicionais: if / else</h2>
<p>Tome decisões no seu código baseado em condições:</p>`,
        },
        {
          id: '2-if-code',
          type: 'example',
          content: `const idade = 18

if (idade >= 18) {
  console.log("Você é maior de idade!")
} else {
  console.log("Você é menor de idade!")
}`,
        },
        {
          id: '2-elseif',
          type: 'text',
          content: `<h3>Múltiplas Condições</h3>
<p>Use <code>else if</code> para verificar várias condições:</p>`,
        },
        {
          id: '2-elseif-code',
          type: 'code',
          content: `const nota = 75

if (nota >= 90) {
  console.log("Excelente! Nota A")
} else if (nota >= 70) {
  console.log("Bom! Nota B")
} else if (nota >= 50) {
  console.log("Precisa melhorar. Nota C")
} else {
  console.log("Reprovado")
}`,
        },
        {
          id: '2-logicos',
          type: 'text',
          content: `<h2>Operadores Lógicos</h2>
<p>Combine condições:</p>`,
        },
        {
          id: '2-logicos-code',
          type: 'code',
          content: `const idade = 25
const temCarteira = true

// && (E) - ambas devem ser verdadeiras
if (idade >= 18 && temCarteira) {
  console.log("Pode dirigir!")
}

// || (OU) - uma delas deve ser verdadeira
const weekend = true
const feriado = false
if (weekend || feriado) {
  console.log("Dia de descanso!")
}

// ! (NÃO) - inverte o valor
const chovendo = false
if (!chovendo) {
  console.log("Pode sair sem guarda-chuva")
}`,
        },
      ],
      exercises: [
        {
          id: 'ex-2-1',
          title: 'Verificar Par ou Ímpar',
          description: 'Verifique se um número é par ou ímpar usando o operador %',
          initialCode: `const numero = 7

// Se o resto da divisão por 2 for 0, é par
// Use if/else para mostrar "Par" ou "Ímpar"

`,
          solution: `const numero = 7

if (numero % 2 === 0) {
  console.log("Par")
} else {
  console.log("Ímpar")
}`,
          hints: [
            'Use numero % 2 para obter o resto da divisão por 2',
            'Se o resto for 0, o número é par',
          ],
          validation: {
            type: 'output',
            expected: 'ímpar',
          },
        },
        {
          id: 'ex-2-2',
          title: 'Calculadora de Desconto',
          description: 'Aplique desconto se o valor for maior que 100',
          initialCode: `const valorCompra = 150
let valorFinal

// Se valorCompra > 100, aplique 10% de desconto
// Senão, valorFinal = valorCompra
// Mostre o valorFinal

`,
          solution: `const valorCompra = 150
let valorFinal

if (valorCompra > 100) {
  valorFinal = valorCompra * 0.9
} else {
  valorFinal = valorCompra
}

console.log("Valor final:", valorFinal)`,
          hints: [
            'Para aplicar 10% de desconto, multiplique por 0.9',
            'Use let para valorFinal pois ele será atribuído dentro do if',
          ],
          validation: {
            type: 'output',
            expected: '135',
          },
        },
      ],
      project: {
        id: 'verificador-idade',
        title: 'Verificador de Idade',
        description: 'Crie um sistema que verifica a categoria etária',
        objectives: [
          'Classificar idade em categorias (criança, adolescente, adulto, idoso)',
          'Usar if/else if/else',
          'Mostrar mensagem apropriada',
        ],
        starterCode: `const idade = 35

// Classifique a idade:
// 0-12: "Criança"
// 13-17: "Adolescente"
// 18-59: "Adulto"
// 60+: "Idoso"

`,
        hints: [
          'Comece verificando a maior faixa primeiro ou a menor',
          'Use && para verificar intervalos: idade >= 13 && idade <= 17',
          'Lembre-se de usar else if para múltiplas condições',
        ],
        solution: `const idade = 35

if (idade <= 12) {
  console.log("Criança")
} else if (idade <= 17) {
  console.log("Adolescente")
} else if (idade <= 59) {
  console.log("Adulto")
} else {
  console.log("Idoso")
}`,
      },
    },
    // SEÇÃO 3: Loops e Arrays
    {
      id: 'loops-arrays',
      title: 'Loops e Arrays',
      description: 'Trabalhe com listas de dados e repita ações automaticamente',
      content: [
        {
          id: '3-arrays-intro',
          type: 'text',
          content: `<h2>O que são Arrays?</h2>
<p>Arrays são <strong>listas ordenadas</strong> que guardam múltiplos valores. Pense em uma lista de compras!</p>`,
        },
        {
          id: '3-arrays-criar',
          type: 'code',
          content: `// Criando arrays
const frutas = ["maçã", "banana", "laranja"]
const numeros = [1, 2, 3, 4, 5]
const misto = ["texto", 42, true]

// Acessando elementos (começa em 0!)
console.log(frutas[0])  // "maçã"
console.log(frutas[1])  // "banana"
console.log(frutas[2])  // "laranja"

// Tamanho do array
console.log(frutas.length)  // 3`,
        },
        {
          id: '3-warning-index',
          type: 'warning',
          content: `<strong>Atenção!</strong> Arrays começam no índice <code>0</code>, não <code>1</code>! O primeiro item está na posição 0.`,
        },
        {
          id: '3-arrays-metodos',
          type: 'text',
          content: `<h3>Métodos Úteis de Arrays</h3>`,
        },
        {
          id: '3-metodos-code',
          type: 'code',
          content: `const frutas = ["maçã", "banana"]

// Adicionar no final
frutas.push("laranja")
console.log(frutas) // ["maçã", "banana", "laranja"]

// Remover do final
const ultima = frutas.pop()
console.log(ultima) // "laranja"

// Adicionar no início
frutas.unshift("uva")
console.log(frutas) // ["uva", "maçã", "banana"]

// Remover do início
const primeira = frutas.shift()
console.log(primeira) // "uva"

// Encontrar índice
const indice = frutas.indexOf("banana")
console.log(indice) // 1`,
        },
        {
          id: '3-for-intro',
          type: 'text',
          content: `<h2>Loop: for</h2>
<p>Use <code>for</code> para repetir ações um número definido de vezes:</p>`,
        },
        {
          id: '3-for-code',
          type: 'example',
          content: `// Estrutura: for (início; condição; incremento)
for (let i = 0; i < 5; i++) {
  console.log("Número:", i)
}
// Imprime: 0, 1, 2, 3, 4`,
        },
        {
          id: '3-for-array',
          type: 'text',
          content: `<h3>Percorrendo Arrays com for</h3>`,
        },
        {
          id: '3-for-array-code',
          type: 'code',
          content: `const frutas = ["maçã", "banana", "laranja"]

for (let i = 0; i < frutas.length; i++) {
  console.log(frutas[i])
}
// maçã
// banana
// laranja`,
        },
        {
          id: '3-forof',
          type: 'text',
          content: `<h3>Loop: for...of (mais simples!)</h3>`,
        },
        {
          id: '3-forof-code',
          type: 'example',
          content: `const frutas = ["maçã", "banana", "laranja"]

// Mais simples para percorrer arrays
for (const fruta of frutas) {
  console.log(fruta)
}
// maçã
// banana
// laranja`,
        },
        {
          id: '3-tip-forof',
          type: 'tip',
          content: `<strong>Use <code>for...of</code></strong> quando você só precisa dos valores. Use <code>for</code> tradicional quando precisar do índice.`,
        },
        {
          id: '3-while',
          type: 'text',
          content: `<h2>Loop: while</h2>
<p>Use <code>while</code> quando não souber quantas vezes irá repetir:</p>`,
        },
        {
          id: '3-while-code',
          type: 'code',
          content: `let contador = 0

while (contador < 3) {
  console.log("Contagem:", contador)
  contador++
}
// Contagem: 0
// Contagem: 1
// Contagem: 2`,
        },
      ],
      exercises: [
        {
          id: 'ex-3-1',
          title: 'Soma de Array',
          description: 'Calcule a soma de todos os números do array',
          initialCode: `const numeros = [10, 20, 30, 40, 50]
let soma = 0

// Use um loop para somar todos os números
// Mostre a soma total

`,
          solution: `const numeros = [10, 20, 30, 40, 50]
let soma = 0

for (const num of numeros) {
  soma = soma + num
}

console.log("Soma total:", soma)`,
          hints: [
            'Inicie soma com 0',
            'A cada iteração, adicione o número atual à soma',
            'Use for...of para simplificar',
          ],
          validation: {
            type: 'output',
            expected: '150',
          },
        },
        {
          id: 'ex-3-2',
          title: 'Encontrar Maior',
          description: 'Encontre o maior número do array',
          initialCode: `const numeros = [45, 12, 89, 34, 67]
let maior = numeros[0]

// Use um loop para encontrar o maior número
// Compare cada número com o atual maior

`,
          solution: `const numeros = [45, 12, 89, 34, 67]
let maior = numeros[0]

for (const num of numeros) {
  if (num > maior) {
    maior = num
  }
}

console.log("Maior número:", maior)`,
          hints: [
            'Comece assumindo que o primeiro é o maior',
            'Compare cada número com o maior atual',
            'Se for maior, atualize a variável maior',
          ],
          validation: {
            type: 'output',
            expected: '89',
          },
        },
      ],
      project: {
        id: 'lista-tarefas-simples',
        title: 'Lista de Tarefas Simples',
        description: 'Crie uma lista de tarefas e mostre-as formatadas',
        objectives: [
          'Criar um array com tarefas',
          'Usar push para adicionar tarefas',
          'Percorrer e mostrar cada tarefa numerada',
        ],
        starterCode: `// Lista de Tarefas
const tarefas = []

// 1. Adicione 3 tarefas usando push
// 2. Mostre todas as tarefas numeradas
//    Exemplo: "1. Comprar pão"

`,
        hints: [
          'Use tarefas.push("sua tarefa")',
          'No loop, use i + 1 para numerar começando em 1',
          'Concatene o número com a tarefa: (i + 1) + ". " + tarefa',
        ],
        solution: `const tarefas = []

tarefas.push("Comprar pão")
tarefas.push("Estudar JavaScript")
tarefas.push("Fazer exercícios")

console.log("=== Minhas Tarefas ===")
for (let i = 0; i < tarefas.length; i++) {
  console.log((i + 1) + ". " + tarefas[i])
}`,
      },
    },
    // SEÇÃO 4: Funções
    {
      id: 'funcoes',
      title: 'Funções',
      description: 'Crie blocos de código reutilizáveis',
      content: [
        {
          id: '4-intro',
          type: 'text',
          content: `<h2>O que são Funções?</h2>
<p>Funções são <strong>blocos de código reutilizáveis</strong>. Imagine que você tem uma receita de bolo que usa várias vezes - em vez de escrever todos os passos sempre, você apenas diz "faça o bolo". Funções fazem isso no código!</p>`,
        },
        {
          id: '4-declaracao',
          type: 'text',
          content: `<h3>Declarando Funções</h3>
<p>Existem várias formas de criar funções em JavaScript:</p>`,
        },
        {
          id: '4-declaracao-code',
          type: 'code',
          content: `// 1. Declaração de função (Function Declaration)
function saudar() {
  console.log("Olá!")
}

saudar() // Chama a função
// Output: Olá!

// 2. Função com nome descritivo
function calcularAreaRetangulo() {
  const base = 5
  const altura = 3
  const area = base * altura
  console.log("Área:", area)
}

calcularAreaRetangulo()
// Output: Área: 15`,
        },
        {
          id: '4-parametros',
          type: 'text',
          content: `<h3>Parâmetros (Inputs)</h3>
<p>Parâmetros são <strong>valores que você passa</strong> para a função usar:</p>`,
        },
        {
          id: '4-parametros-code',
          type: 'example',
          content: `// Função com parâmetros
function saudarPessoa(nome) {
  console.log("Olá, " + nome + "!")
}

saudarPessoa("Maria")  // Olá, Maria!
saudarPessoa("João")   // Olá, João!

// Múltiplos parâmetros
function somar(a, b) {
  const resultado = a + b
  console.log(resultado)
}

somar(5, 3)   // 8
somar(10, 20) // 30`,
        },
        {
          id: '4-return',
          type: 'text',
          content: `<h3>Return (Saída)</h3>
<p>Use <code>return</code> para a função <strong>devolver um valor</strong>:</p>`,
        },
        {
          id: '4-return-code',
          type: 'code',
          content: `// SEM return - só executa
function mostrarSoma(a, b) {
  console.log(a + b)
}

mostrarSoma(5, 3) // 8
// Mas não podemos usar o resultado!

// COM return - devolve o valor
function calcularSoma(a, b) {
  return a + b
}

const resultado = calcularSoma(5, 3)
console.log(resultado) // 8

// Podemos usar o valor em outros lugares
const dobro = calcularSoma(5, 3) * 2
console.log(dobro) // 16`,
        },
        {
          id: '4-tip-return',
          type: 'tip',
          content: `<strong>Regra de Ouro:</strong> Se você precisa <strong>usar o resultado</strong> da função depois, use <code>return</code>. Se só quer executar ações (como console.log), não precisa.`,
        },
        {
          id: '4-arrow',
          type: 'text',
          content: `<h3>Arrow Functions (Funções Seta) ⭐</h3>
<p>É a <strong>sintaxe moderna</strong> mais usada hoje em dia. Mais curta e elegante!</p>`,
        },
        {
          id: '4-arrow-code',
          type: 'example',
          content: `// Função tradicional
function somar(a, b) {
  return a + b
}

// Arrow function - mesma coisa!
const somar = (a, b) => {
  return a + b
}

// Arrow function SUPER curta (sem chaves)
// Quando tem só return, pode omitir
const somar = (a, b) => a + b

// Com um parâmetro só, pode omitir parênteses
const dobrar = numero => numero * 2

console.log(somar(5, 3))   // 8
console.log(dobrar(10))    // 20`,
        },
        {
          id: '4-arrow-tip',
          type: 'tip',
          content: `<strong>Use Arrow Functions</strong> sempre que possível! É o padrão moderno e é o que você verá em Vue.js o tempo todo.`,
        },
        {
          id: '4-parametros-default',
          type: 'text',
          content: `<h3>Parâmetros Padrão</h3>
<p>Você pode definir valores padrão caso o parâmetro não seja passado:</p>`,
        },
        {
          id: '4-parametros-default-code',
          type: 'code',
          content: `// Sem valor padrão
const saudar = (nome) => {
  console.log("Olá, " + nome)
}
saudar() // Olá, undefined ❌

// Com valor padrão
const saudarComPadrao = (nome = "visitante") => {
  console.log("Olá, " + nome)
}

saudarComPadrao()        // Olá, visitante ✅
saudarComPadrao("Ana")   // Olá, Ana

// Múltiplos parâmetros com padrão
const calcularPreco = (valor, desconto = 0) => {
  return valor - desconto
}

console.log(calcularPreco(100))     // 100
console.log(calcularPreco(100, 10)) // 90`,
        },
        {
          id: '4-callback',
          type: 'text',
          content: `<h3>Callbacks (Funções como Parâmetros)</h3>
<p>Em JavaScript, funções são <strong>"cidadãos de primeira classe"</strong> - você pode passar funções como parâmetros!</p>`,
        },
        {
          id: '4-callback-code',
          type: 'example',
          content: `// Função que recebe outra função
const executarOperacao = (a, b, operacao) => {
  return operacao(a, b)
}

// Funções para passar
const somar = (x, y) => x + y
const multiplicar = (x, y) => x * y

console.log(executarOperacao(5, 3, somar))        // 8
console.log(executarOperacao(5, 3, multiplicar))  // 15

// Callback inline (direto)
console.log(executarOperacao(5, 3, (x, y) => x - y)) // 2`,
        },
        {
          id: '4-callback-real',
          type: 'text',
          content: `<h3>Exemplo Real de Callback</h3>
<p>Callbacks são muito usados em arrays e eventos:</p>`,
        },
        {
          id: '4-callback-real-code',
          type: 'code',
          content: `const numeros = [1, 2, 3, 4, 5]

// forEach recebe uma função callback
numeros.forEach((numero) => {
  console.log(numero * 2)
})
// Output:
// 2
// 4
// 6
// 8
// 10

// Exemplo com setTimeout (executa depois de X milissegundos)
console.log("Inicio")

setTimeout(() => {
  console.log("Executou depois de 2 segundos!")
}, 2000)

console.log("Fim")`,
        },
        {
          id: '4-warning-scope',
          type: 'warning',
          content: `<strong>Escopo de Variáveis:</strong> Variáveis declaradas dentro de funções só existem dentro delas! Isso é chamado de <strong>escopo local</strong>.`,
        },
        {
          id: '4-scope-code',
          type: 'example',
          content: `const global = "Visível em todo lugar"

const minhaFuncao = () => {
  const local = "Só existe aqui dentro"
  console.log(global) // ✅ Funciona
  console.log(local)  // ✅ Funciona
}

minhaFuncao()
console.log(global) // ✅ Funciona
console.log(local)  // ❌ ERRO! local não existe aqui`,
        },
      ],
      exercises: [
        {
          id: 'ex-4-1',
          title: 'Criar Função de Saudação',
          description: 'Crie uma função que recebe um nome e retorna uma saudação',
          initialCode: `// Crie uma arrow function chamada "saudar"
// que recebe um parâmetro "nome"
// e retorna "Bem-vindo, [nome]!"

// const saudar = ...

// Teste:
console.log(saudar("Maria"))
// Deve mostrar: Bem-vindo, Maria!
`,
          solution: `const saudar = (nome) => {
  return "Bem-vindo, " + nome + "!"
}

// Ou versão curta:
// const saudar = (nome) => "Bem-vindo, " + nome + "!"

console.log(saudar("Maria"))`,
          hints: [
            'Use arrow function: const saudar = (nome) => { ... }',
            'Use return para devolver a string',
            'Concatene strings com +',
          ],
          validation: {
            type: 'output',
            expected: 'Bem-vindo',
          },
        },
        {
          id: 'ex-4-2',
          title: 'Calculadora de Média',
          description: 'Crie uma função que calcula a média de 3 números',
          initialCode: `// Crie uma função "calcularMedia"
// que recebe 3 números e retorna a média

// const calcularMedia = ...

console.log(calcularMedia(7, 8, 9))
// Deve mostrar: 8
`,
          solution: `const calcularMedia = (n1, n2, n3) => {
  const soma = n1 + n2 + n3
  const media = soma / 3
  return media
}

// Versão curta:
// const calcularMedia = (n1, n2, n3) => (n1 + n2 + n3) / 3

console.log(calcularMedia(7, 8, 9))`,
          hints: [
            'Some os 3 números primeiro',
            'Divida a soma por 3',
            'Use return para devolver o resultado',
          ],
          validation: {
            type: 'output',
            expected: '8',
          },
        },
        {
          id: 'ex-4-3',
          title: 'Verificador de Par',
          description: 'Crie uma função que retorna true se o número for par',
          initialCode: `// Crie uma função "ehPar"
// que recebe um número
// e retorna true se for par, false se for ímpar

// const ehPar = ...

console.log(ehPar(4))  // true
console.log(ehPar(7))  // false
`,
          solution: `const ehPar = (numero) => {
  return numero % 2 === 0
}

// Versão curta:
// const ehPar = (numero) => numero % 2 === 0

console.log(ehPar(4))
console.log(ehPar(7))`,
          hints: [
            'Use numero % 2 para verificar o resto da divisão por 2',
            'Se o resto for 0, é par',
            'Use === 0 para comparar',
          ],
          validation: {
            type: 'output',
            expected: 'true',
          },
        },
      ],
      project: {
        id: 'conversor-temperatura',
        title: 'Conversor de Temperatura',
        description: 'Crie funções para converter entre Celsius e Fahrenheit',
        objectives: [
          'Criar função celsiusParaFahrenheit',
          'Criar função fahrenheitParaCelsius',
          'Testar com vários valores',
        ],
        starterCode: `// Conversor de Temperatura
//
// Fórmulas:
// Celsius → Fahrenheit: (C × 9/5) + 32
// Fahrenheit → Celsius: (F - 32) × 5/9

// 1. Crie a função celsiusParaFahrenheit
// const celsiusParaFahrenheit = ...

// 2. Crie a função fahrenheitParaCelsius
// const fahrenheitParaCelsius = ...

// 3. Teste as funções
console.log("100°C =", celsiusParaFahrenheit(100), "°F")
console.log("32°F =", fahrenheitParaCelsius(32), "°C")
`,
        hints: [
          'Use arrow functions',
          'Lembre de usar parênteses na ordem correta das operações',
          '100°C deve ser 212°F',
          '32°F deve ser 0°C',
        ],
        solution: `const celsiusParaFahrenheit = (celsius) => {
  return (celsius * 9/5) + 32
}

const fahrenheitParaCelsius = (fahrenheit) => {
  return (fahrenheit - 32) * 5/9
}

console.log("100°C =", celsiusParaFahrenheit(100), "°F")
console.log("32°F =", fahrenheitParaCelsius(32), "°C")
console.log("0°C =", celsiusParaFahrenheit(0), "°F")
console.log("212°F =", fahrenheitParaCelsius(212), "°C")`,
      },
    },
    // SEÇÃO 5: Objetos
    {
      id: 'objetos',
      title: 'Objetos',
      description: 'Organize dados complexos em estruturas poderosas',
      content: [
        {
          id: '5-intro',
          type: 'text',
          content: `<h2>O que são Objetos?</h2>
<p>Objetos são <strong>coleções de propriedades</strong> relacionadas. É como uma ficha com várias informações sobre algo. Pense em uma ficha de cadastro: tem nome, idade, endereço, etc.</p>
<p>Em vez de criar várias variáveis separadas, agrupamos tudo em um objeto!</p>`,
        },
        {
          id: '5-criacao',
          type: 'text',
          content: `<h3>Criando Objetos</h3>`,
        },
        {
          id: '5-criacao-code',
          type: 'code',
          content: `// Forma antiga: variáveis separadas ❌
const usuarioNome = "Ana"
const usuarioIdade = 28
const usuarioEmail = "ana@email.com"

// Forma moderna: um objeto! ✅
const usuario = {
  nome: "Ana",
  idade: 28,
  email: "ana@email.com"
}

// Objeto com diferentes tipos
const produto = {
  id: 1,
  nome: "Notebook",
  preco: 2500,
  disponivel: true,
  categorias: ["eletrônicos", "informática"]
}`,
        },
        {
          id: '5-acesso',
          type: 'text',
          content: `<h3>Acessando Propriedades</h3>
<p>Existem duas formas de acessar propriedades:</p>`,
        },
        {
          id: '5-acesso-code',
          type: 'example',
          content: `const usuario = {
  nome: "Maria",
  idade: 25,
  cidade: "São Paulo"
}

// 1. Notação de ponto (mais comum)
console.log(usuario.nome)   // "Maria"
console.log(usuario.idade)  // 25

// 2. Notação de colchetes
console.log(usuario["cidade"]) // "São Paulo"

// Útil com variáveis
const propriedade = "nome"
console.log(usuario[propriedade]) // "Maria"`,
        },
        {
          id: '5-modificar',
          type: 'text',
          content: `<h3>Modificando e Adicionando Propriedades</h3>`,
        },
        {
          id: '5-modificar-code',
          type: 'code',
          content: `const usuario = {
  nome: "João",
  idade: 30
}

// Modificar
usuario.idade = 31

// Adicionar
usuario.email = "joao@email.com"

console.log(usuario)`,
        },
        {
          id: '5-metodos',
          type: 'text',
          content: `<h3>Métodos (Funções dentro de Objetos)</h3>`,
        },
        {
          id: '5-metodos-code',
          type: 'example',
          content: `const calculadora = {
  marca: "Casio",
  somar: (a, b) => a + b,
  subtrair: (a, b) => a - b
}

console.log(calculadora.somar(5, 3)) // 8`,
        },
        {
          id: '5-this',
          type: 'text',
          content: `<h3>A palavra-chave "this"</h3>
<p><code>this</code> se refere ao próprio objeto:</p>`,
        },
        {
          id: '5-this-code',
          type: 'code',
          content: `const usuario = {
  nome: "Ana",
  idade: 25,
  apresentar: function() {
    return "Olá, sou " + this.nome
  }
}

console.log(usuario.apresentar())`,
        },
        {
          id: '5-object-methods',
          type: 'text',
          content: `<h3>Métodos Úteis do Object</h3>`,
        },
        {
          id: '5-object-methods-code',
          type: 'example',
          content: `const produto = {
  nome: "Mouse",
  preco: 50
}

// Object.keys() - array de chaves
console.log(Object.keys(produto))    // ["nome", "preco"]

// Object.values() - array de valores
console.log(Object.values(produto))  // ["Mouse", 50]

// Object.entries() - array de [chave, valor]
console.log(Object.entries(produto)) // [["nome", "Mouse"], ["preco", 50]]`,
        },
      ],
      exercises: [
        {
          id: 'ex-5-1',
          title: 'Criar Objeto Livro',
          description: 'Crie um objeto representando um livro',
          initialCode: `// Crie um objeto "livro" com:
// titulo, autor, ano, paginas

console.log(livro.titulo)
`,
          solution: `const livro = {
  titulo: "1984",
  autor: "George Orwell",
  ano: 1949,
  paginas: 328
}

console.log(livro.titulo)`,
          hints: ['Use chaves {}', 'Separe com vírgula'],
          validation: { type: 'output', expected: '1984' },
        },
        {
          id: 'ex-5-2',
          title: 'Objeto com Método',
          description: 'Crie objeto pessoa com método apresentar',
          initialCode: `// Crie objeto pessoa com método apresentar()

console.log(pessoa.apresentar())
`,
          solution: `const pessoa = {
  nome: "Maria",
  apresentar: function() {
    return "Olá, sou " + this.nome
  }
}

console.log(pessoa.apresentar())`,
          hints: ['Use function() para ter this', 'Retorne string'],
          validation: { type: 'output', expected: 'Olá' },
        },
      ],
      project: {
        id: 'cadastro-produto',
        title: 'Sistema de Cadastro',
        description: 'Sistema para gerenciar produtos',
        objectives: ['Array de produtos', 'Função adicionar', 'Função buscar', 'Função listar'],
        starterCode: `const produtos = []

const adicionarProduto = (id, nome, preco) => {
  // Implemente
}

const listarProdutos = () => {
  // Implemente
}

adicionarProduto(1, "Mouse", 50)
listarProdutos()`,
        hints: ['Produtos são objetos', 'Use push()', 'Use for...of'],
        solution: `const produtos = []

const adicionarProduto = (id, nome, preco) => {
  produtos.push({ id, nome, preco })
}

const listarProdutos = () => {
  for (const p of produtos) {
    console.log(\`\${p.id}: \${p.nome} - R$ \${p.preco}\`)
  }
}

adicionarProduto(1, "Mouse", 50)
adicionarProduto(2, "Teclado", 120)
listarProdutos()`,
      },
    },
    // SEÇÃO 6: Métodos de Array
    {
      id: 'metodos-array',
      title: 'Métodos de Array',
      description: 'Transforme e filtre arrays com métodos poderosos',
      content: [
        {
          id: '6-intro',
          type: 'text',
          content: `<h2>Métodos Modernos de Array ⭐</h2>
<p>Estes métodos são <strong>ESSENCIAIS</strong> em JavaScript moderno e Vue! Você vai usá-los o tempo todo.</p>
<p>Todos eles recebem uma <strong>função callback</strong> que é executada para cada item do array.</p>`,
        },
        {
          id: '6-map',
          type: 'text',
          content: `<h3>map() - Transformar Array</h3>
<p>Cria um <strong>novo array</strong> transformando cada elemento:</p>`,
        },
        {
          id: '6-map-code',
          type: 'code',
          content: `const numeros = [1, 2, 3, 4, 5]

// Dobrar cada número
const dobrados = numeros.map((num) => num * 2)
console.log(dobrados) // [2, 4, 6, 8, 10]

// Array de objetos
const usuarios = [
  { nome: "Ana", idade: 25 },
  { nome: "Bruno", idade: 30 }
]

// Extrair apenas os nomes
const nomes = usuarios.map((usuario) => usuario.nome)
console.log(nomes) // ["Ana", "Bruno"]

// Adicionar propriedade
const comEmail = usuarios.map((user) => ({
  ...user,
  email: user.nome.toLowerCase() + "@email.com"
}))`,
        },
        {
          id: '6-filter',
          type: 'text',
          content: `<h3>filter() - Filtrar Array</h3>
<p>Cria um <strong>novo array</strong> apenas com elementos que passam no teste:</p>`,
        },
        {
          id: '6-filter-code',
          type: 'example',
          content: `const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// Apenas números pares
const pares = numeros.filter((num) => num % 2 === 0)
console.log(pares) // [2, 4, 6, 8, 10]

// Apenas maiores que 5
const maiores = numeros.filter((num) => num > 5)
console.log(maiores) // [6, 7, 8, 9, 10]

// Com objetos
const produtos = [
  { nome: "Mouse", preco: 50 },
  { nome: "Teclado", preco: 150 },
  { nome: "Monitor", preco: 800 }
]

// Produtos baratos (menos de R$ 100)
const baratos = produtos.filter((p) => p.preco < 100)
console.log(baratos) // [{ nome: "Mouse", preco: 50 }]`,
        },
        {
          id: '6-find',
          type: 'text',
          content: `<h3>find() - Encontrar Elemento</h3>
<p>Retorna o <strong>primeiro elemento</strong> que passa no teste:</p>`,
        },
        {
          id: '6-find-code',
          type: 'code',
          content: `const usuarios = [
  { id: 1, nome: "Ana" },
  { id: 2, nome: "Bruno" },
  { id: 3, nome: "Carlos" }
]

// Encontrar por ID
const usuario = usuarios.find((u) => u.id === 2)
console.log(usuario) // { id: 2, nome: "Bruno" }

// Se não encontrar, retorna undefined
const inexistente = usuarios.find((u) => u.id === 999)
console.log(inexistente) // undefined`,
        },
        {
          id: '6-reduce',
          type: 'text',
          content: `<h3>reduce() - Reduzir a um Valor</h3>
<p>Reduz o array a <strong>um único valor</strong>. Útil para somas, contagens, etc:</p>`,
        },
        {
          id: '6-reduce-code',
          type: 'example',
          content: `const numeros = [1, 2, 3, 4, 5]

// Somar todos
const soma = numeros.reduce((acumulador, numero) => {
  return acumulador + numero
}, 0) // 0 é o valor inicial

console.log(soma) // 15

// Versão curta
const somaSimples = numeros.reduce((acc, n) => acc + n, 0)

// Com objetos: total de um carrinho
const carrinho = [
  { produto: "Mouse", preco: 50 },
  { produto: "Teclado", preco: 150 }
]

const total = carrinho.reduce((acc, item) => acc + item.preco, 0)
console.log(total) // 200`,
        },
        {
          id: '6-some-every',
          type: 'text',
          content: `<h3>some() e every() - Verificações</h3>
<p><code>some()</code>: retorna true se <strong>ALGUM</strong> elemento passa no teste<br>
<code>every()</code>: retorna true se <strong>TODOS</strong> os elementos passam</p>`,
        },
        {
          id: '6-some-every-code',
          type: 'code',
          content: `const numeros = [1, 2, 3, 4, 5]

// Algum número é maior que 4?
const temMaiorQue4 = numeros.some((n) => n > 4)
console.log(temMaiorQue4) // true

// Todos são positivos?
const todosPositivos = numeros.every((n) => n > 0)
console.log(todosPositivos) // true

// Todos são maiores que 10?
const todosMaiores10 = numeros.every((n) => n > 10)
console.log(todosMaiores10) // false`,
        },
        {
          id: '6-encadeamento',
          type: 'text',
          content: `<h3>Encadeamento (Chaining) 🔥</h3>
<p>Você pode <strong>combinar</strong> vários métodos em sequência:</p>`,
        },
        {
          id: '6-encadeamento-code',
          type: 'example',
          content: `const produtos = [
  { nome: "Mouse", preco: 50, categoria: "eletrônicos" },
  { nome: "Teclado", preco: 150, categoria: "eletrônicos" },
  { nome: "Caneta", preco: 5, categoria: "papelaria" },
  { nome: "Caderno", preco: 20, categoria: "papelaria" }
]

// Encadear: filtrar eletrônicos, pegar nomes, deixar maiúsculo
const eletronicosNomes = produtos
  .filter((p) => p.categoria === "eletrônicos")
  .map((p) => p.nome.toUpperCase())

console.log(eletronicosNomes) // ["MOUSE", "TECLADO"]

// Soma dos preços de eletrônicos
const totalEletronicos = produtos
  .filter((p) => p.categoria === "eletrônicos")
  .reduce((total, p) => total + p.preco, 0)

console.log(totalEletronicos) // 200`,
        },
        {
          id: '6-tip',
          type: 'tip',
          content: `<strong>Dica Profissional:</strong> Em Vue, você usará <code>map</code> e <code>filter</code> constantemente para renderizar listas dinamicamente!`,
        },
      ],
      exercises: [
        {
          id: 'ex-6-1',
          title: 'Dobrar Preços',
          description: 'Use map para dobrar todos os preços',
          initialCode: `const precos = [10, 25, 50, 100]

// Use map para dobrar cada preço
// const precosDobrados = ...

console.log(precosDobrados)
`,
          solution: `const precos = [10, 25, 50, 100]

const precosDobrados = precos.map((preco) => preco * 2)

console.log(precosDobrados) // [20, 50, 100, 200]`,
          hints: ['Use .map()', 'Multiplique por 2'],
          validation: { type: 'output', expected: '20' },
        },
        {
          id: 'ex-6-2',
          title: 'Filtrar Aprovados',
          description: 'Filtre alunos com nota >= 7',
          initialCode: `const alunos = [
  { nome: "Ana", nota: 8 },
  { nome: "Bruno", nota: 5 },
  { nome: "Carlos", nota: 9 },
  { nome: "Diana", nota: 6 }
]

// Filtre alunos com nota >= 7
// const aprovados = ...

console.log(aprovados)
`,
          solution: `const alunos = [
  { nome: "Ana", nota: 8 },
  { nome: "Bruno", nota: 5 },
  { nome: "Carlos", nota: 9 },
  { nome: "Diana", nota: 6 }
]

const aprovados = alunos.filter((aluno) => aluno.nota >= 7)

console.log(aprovados)`,
          hints: ['Use .filter()', 'Teste aluno.nota >= 7'],
          validation: { type: 'output', expected: 'Ana' },
        },
        {
          id: 'ex-6-3',
          title: 'Soma com Reduce',
          description: 'Calcule a soma total usando reduce',
          initialCode: `const valores = [100, 250, 75, 300]

// Use reduce para somar todos os valores
// const total = ...

console.log(total)
`,
          solution: `const valores = [100, 250, 75, 300]

const total = valores.reduce((acc, valor) => acc + valor, 0)

console.log(total) // 725`,
          hints: ['Use .reduce()', 'Comece com 0', 'acc + valor'],
          validation: { type: 'output', expected: '725' },
        },
      ],
      project: {
        id: 'loja-produtos',
        title: 'Sistema de Loja',
        description: 'Use métodos de array para gerenciar produtos',
        objectives: [
          'Filtrar produtos por categoria',
          'Encontrar produto mais caro',
          'Calcular valor total do estoque',
          'Listar nomes em maiúscula',
        ],
        starterCode: `const produtos = [
  { id: 1, nome: "Mouse", preco: 50, categoria: "eletrônicos", estoque: 10 },
  { id: 2, nome: "Teclado", preco: 150, categoria: "eletrônicos", estoque: 5 },
  { id: 3, nome: "Caneta", preco: 5, categoria: "papelaria", estoque: 100 },
  { id: 4, nome: "Caderno", preco: 20, categoria: "papelaria", estoque: 30 }
]

// 1. Filtrar eletrônicos
const eletronicos = // ...

// 2. Encontrar mais caro
const maisCaro = // ...

// 3. Valor total do estoque
const valorTotal = // ...

// 4. Nomes em maiúscula
const nomes = // ...

console.log("Eletrônicos:", eletronicos)
console.log("Mais caro:", maisCaro)
console.log("Valor total:", valorTotal)
console.log("Nomes:", nomes)`,
        hints: [
          'Use filter para eletrônicos',
          'Use reduce para encontrar o mais caro',
          'Para valor total: some preco * estoque',
          'Use map para transformar nomes',
        ],
        solution: `const produtos = [
  { id: 1, nome: "Mouse", preco: 50, categoria: "eletrônicos", estoque: 10 },
  { id: 2, nome: "Teclado", preco: 150, categoria: "eletrônicos", estoque: 5 },
  { id: 3, nome: "Caneta", preco: 5, categoria: "papelaria", estoque: 100 },
  { id: 4, nome: "Caderno", preco: 20, categoria: "papelaria", estoque: 30 }
]

const eletronicos = produtos.filter((p) => p.categoria === "eletrônicos")

const maisCaro = produtos.reduce((max, p) => p.preco > max.preco ? p : max)

const valorTotal = produtos.reduce((total, p) => total + (p.preco * p.estoque), 0)

const nomes = produtos.map((p) => p.nome.toUpperCase())

console.log("Eletrônicos:", eletronicos)
console.log("Mais caro:", maisCaro)
console.log("Valor total:", valorTotal)
console.log("Nomes:", nomes)`,
      },
    },
    // SEÇÃO 7: JavaScript ES6+ Moderno
    {
      id: 'es6-moderno',
      title: 'JavaScript ES6+ Moderno',
      description: 'Recursos modernos essenciais do JavaScript',
      content: [
        {
          id: '7-intro',
          type: 'text',
          content: `<h2>ES6+ : JavaScript Moderno 🚀</h2>
<p>ES6 (ECMAScript 2015) trouxe recursos incríveis. Estes são <strong>MUITO usados em Vue</strong>!</p>`,
        },
        {
          id: '7-template-literals',
          type: 'text',
          content: `<h3>Template Literals (Template Strings)</h3>
<p>Forma moderna de criar strings com variáveis. Use <strong>crases</strong> \` em vez de aspas:</p>`,
        },
        {
          id: '7-template-code',
          type: 'code',
          content: `const nome = "Maria"
const idade = 28

// Forma antiga ❌
const msg1 = "Olá, " + nome + "! Você tem " + idade + " anos."

// Forma moderna ✅
const msg2 = \`Olá, \${nome}! Você tem \${idade} anos.\`

// Múltiplas linhas
const html = \`
  <div>
    <h1>\${nome}</h1>
    <p>Idade: \${idade}</p>
  </div>
\`

// Expressões dentro
const preco = 100
const desconto = 10
console.log(\`Total: R$ \${preco - desconto}\`) // Total: R$ 90`,
        },
        {
          id: '7-destructuring',
          type: 'text',
          content: `<h3>Destructuring (Desestruturação) 🔥</h3>
<p>Extraia valores de objetos e arrays de forma elegante:</p>`,
        },
        {
          id: '7-destructuring-object',
          type: 'example',
          content: `// SEM destructuring ❌
const usuario = { nome: "Ana", idade: 25, cidade: "SP" }
const nome = usuario.nome
const idade = usuario.idade

// COM destructuring ✅
const { nome, idade } = usuario
console.log(nome)  // "Ana"
console.log(idade) // 25

// Renomear variáveis
const { nome: nomeUsuario, idade: idadeUsuario } = usuario

// Valores padrão
const { email = "sem@email.com" } = usuario
console.log(email) // "sem@email.com"

// Destructuring em parâmetros de função
const saudar = ({ nome, idade }) => {
  console.log(\`Olá, \${nome}! Idade: \${idade}\`)
}

saudar(usuario)`,
        },
        {
          id: '7-destructuring-array',
          type: 'code',
          content: `// Destructuring de Arrays
const cores = ["vermelho", "verde", "azul"]

const [primeira, segunda] = cores
console.log(primeira) // "vermelho"
console.log(segunda)  // "verde"

// Pular elementos
const [, , terceira] = cores
console.log(terceira) // "azul"

// Com resto (...)
const numeros = [1, 2, 3, 4, 5]
const [primeiro, segundo, ...resto] = numeros
console.log(primeiro) // 1
console.log(segundo)  // 2
console.log(resto)    // [3, 4, 5]`,
        },
        {
          id: '7-spread',
          type: 'text',
          content: `<h3>Spread Operator (...) 🔥</h3>
<p>Espalha elementos de arrays ou objetos:</p>`,
        },
        {
          id: '7-spread-code',
          type: 'example',
          content: `// Spread em Arrays
const arr1 = [1, 2, 3]
const arr2 = [4, 5, 6]

// Juntar arrays
const junto = [...arr1, ...arr2]
console.log(junto) // [1, 2, 3, 4, 5, 6]

// Copiar array
const copia = [...arr1]

// Spread em Objetos
const usuario = { nome: "Ana", idade: 25 }

// Copiar e adicionar propriedades
const usuarioCompleto = {
  ...usuario,
  email: "ana@email.com",
  cidade: "SP"
}

// Sobrescrever propriedades
const usuarioAtualizado = {
  ...usuario,
  idade: 26  // atualiza idade
}`,
        },
        {
          id: '7-rest',
          type: 'text',
          content: `<h3>Rest Parameters (...)</h3>
<p>Coleta múltiplos argumentos em um array:</p>`,
        },
        {
          id: '7-rest-code',
          type: 'code',
          content: `// Função com número variável de argumentos
const somar = (...numeros) => {
  return numeros.reduce((total, n) => total + n, 0)
}

console.log(somar(1, 2))          // 3
console.log(somar(1, 2, 3, 4, 5)) // 15

// Rest com outros parâmetros
const apresentar = (nome, idade, ...hobbies) => {
  console.log(\`Nome: \${nome}\`)
  console.log(\`Idade: \${idade}\`)
  console.log(\`Hobbies: \${hobbies.join(", ")}\`)
}

apresentar("Ana", 25, "ler", "correr", "cozinhar")`,
        },
        {
          id: '7-shorthand',
          type: 'text',
          content: `<h3>Object Property Shorthand</h3>
<p>Atalho para criar objetos quando variável tem mesmo nome da propriedade:</p>`,
        },
        {
          id: '7-shorthand-code',
          type: 'example',
          content: `const nome = "João"
const idade = 30

// Forma antiga ❌
const usuario1 = {
  nome: nome,
  idade: idade
}

// Forma moderna ✅
const usuario2 = { nome, idade }

// Em funções
const criarProduto = (id, nome, preco) => {
  return { id, nome, preco }
}

const produto = criarProduto(1, "Mouse", 50)
console.log(produto) // { id: 1, nome: "Mouse", preco: 50 }`,
        },
        {
          id: '7-optional-chaining',
          type: 'text',
          content: `<h3>Optional Chaining (?.) 🆕</h3>
<p>Acessa propriedades aninhadas com segurança:</p>`,
        },
        {
          id: '7-optional-chaining-code',
          type: 'code',
          content: `const usuario = {
  nome: "Ana",
  endereco: {
    rua: "Av. Paulista"
  }
}

// SEM optional chaining ❌
// Pode dar erro se usuario.endereco não existir
const rua1 = usuario.endereco ? usuario.endereco.rua : undefined

// COM optional chaining ✅
const rua2 = usuario.endereco?.rua
console.log(rua2) // "Av. Paulista"

// Se não existir, retorna undefined
const cidade = usuario.endereco?.cidade
console.log(cidade) // undefined (sem erro!)

// Com arrays
const users = [{ nome: "Ana" }]
const primeiroNome = users[0]?.nome
console.log(primeiroNome) // "Ana"`,
        },
        {
          id: '7-nullish',
          type: 'text',
          content: `<h3>Nullish Coalescing (??)</h3>
<p>Fornece valor padrão apenas se for <code>null</code> ou <code>undefined</code>:</p>`,
        },
        {
          id: '7-nullish-code',
          type: 'example',
          content: `const valor1 = null ?? "padrão"
console.log(valor1) // "padrão"

const valor2 = undefined ?? "padrão"
console.log(valor2) // "padrão"

const valor3 = 0 ?? "padrão"
console.log(valor3) // 0 (diferente de ||)

const valor4 = "" ?? "padrão"
console.log(valor4) // "" (diferente de ||)

// Útil com optional chaining
const usuario = { nome: "Ana" }
const idade = usuario.idade ?? 18
console.log(idade) // 18`,
        },
        {
          id: '7-tip',
          type: 'tip',
          content: `<strong>Vue usa MUITO:</strong> Template literals, destructuring, spread e optional chaining. Domine esses recursos!`,
        },
      ],
      exercises: [
        {
          id: 'ex-7-1',
          title: 'Template Literals',
          description: 'Crie mensagem usando template literals',
          initialCode: `const produto = "Notebook"
const preco = 2500
const desconto = 10

// Crie mensagem com template literal:
// "O Notebook custa R$ 2500 com 10% de desconto"

const mensagem = // ...

console.log(mensagem)
`,
          solution: `const produto = "Notebook"
const preco = 2500
const desconto = 10

const mensagem = \`O \${produto} custa R$ \${preco} com \${desconto}% de desconto\`

console.log(mensagem)`,
          hints: ['Use crases \`\`', 'Interpolação: \${variavel}'],
          validation: { type: 'output', expected: 'Notebook' },
        },
        {
          id: 'ex-7-2',
          title: 'Destructuring',
          description: 'Use destructuring para extrair propriedades',
          initialCode: `const livro = {
  titulo: "1984",
  autor: "George Orwell",
  ano: 1949,
  paginas: 328
}

// Use destructuring para extrair titulo e autor
// const { ... } = livro

console.log(titulo)
console.log(autor)
`,
          solution: `const livro = {
  titulo: "1984",
  autor: "George Orwell",
  ano: 1949,
  paginas: 328
}

const { titulo, autor } = livro

console.log(titulo)
console.log(autor)`,
          hints: ['Use chaves { }', 'Nomes devem ser iguais às propriedades'],
          validation: { type: 'output', expected: '1984' },
        },
        {
          id: 'ex-7-3',
          title: 'Spread Operator',
          description: 'Use spread para mesclar objetos',
          initialCode: `const usuario = { nome: "Ana", idade: 25 }
const contato = { email: "ana@email.com", telefone: "999999999" }

// Use spread para criar objeto com todas as propriedades
// const completo = ...

console.log(completo)
`,
          solution: `const usuario = { nome: "Ana", idade: 25 }
const contato = { email: "ana@email.com", telefone: "999999999" }

const completo = { ...usuario, ...contato }

console.log(completo)`,
          hints: ['Use ...objeto dentro de {}', 'Ordem importa'],
          validation: { type: 'output', expected: 'Ana' },
        },
      ],
      project: {
        id: 'gerenciador-tarefas-moderno',
        title: 'Gerenciador de Tarefas Moderno',
        description: 'Use recursos ES6+ para gerenciar tarefas',
        objectives: [
          'Template literals para formatação',
          'Destructuring em funções',
          'Spread para copiar/atualizar',
          'Optional chaining para segurança',
        ],
        starterCode: `const tarefas = [
  { id: 1, titulo: "Estudar JS", concluida: false },
  { id: 2, titulo: "Fazer exercícios", concluida: true }
]

// Adicionar tarefa (use spread e shorthand)
const adicionarTarefa = (id, titulo) => {
  // Implemente
}

// Atualizar tarefa (use spread)
const atualizarTarefa = (id, atualizacoes) => {
  // Implemente
}

// Listar com template literals
const listarTarefas = () => {
  // Implemente
}

listarTarefas()`,
        hints: [
          'Shorthand: { id, titulo, concluida: false }',
          'Spread: { ...tarefa, ...atualizacoes }',
          'Template: \`\${id}. \${titulo}\`',
          'Use map para transformar',
        ],
        solution: `const tarefas = [
  { id: 1, titulo: "Estudar JS", concluida: false },
  { id: 2, titulo: "Fazer exercícios", concluida: true }
]

const adicionarTarefa = (id, titulo) => {
  const novaTarefa = { id, titulo, concluida: false }
  tarefas.push(novaTarefa)
}

const atualizarTarefa = (id, atualizacoes) => {
  const index = tarefas.findIndex(t => t.id === id)
  if (index !== -1) {
    tarefas[index] = { ...tarefas[index], ...atualizacoes }
  }
}

const listarTarefas = () => {
  tarefas.forEach(({ id, titulo, concluida }) => {
    const status = concluida ? "✓" : "○"
    console.log(\`\${status} \${id}. \${titulo}\`)
  })
}

adicionarTarefa(3, "Praticar Vue")
atualizarTarefa(1, { concluida: true })
listarTarefas()`,
      },
    },
    // SEÇÃO 8: Async/Await e Promises
    {
      id: 'async-promises',
      title: 'Async/Await e Promises',
      description: 'Trabalhe com operações assíncronas e APIs',
      content: [
        {
          id: '8-intro',
          type: 'text',
          content: `<h2>Programação Assíncrona 🚀</h2>
<p>Operações que <strong>levam tempo</strong> (buscar dados de API, ler arquivos) precisam ser assíncronas para não travar o programa.</p>`,
        },
        {
          id: '8-promises',
          type: 'text',
          content: `<h3>Promises (Promessas)</h3>
<p>Uma Promise representa um valor que <strong>ainda não está disponível</strong>, mas estará no futuro:</p>`,
        },
        {
          id: '8-promises-code',
          type: 'code',
          content: `// Simulando operação demorada
const buscarUsuario = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const usuario = { nome: "Ana", id: 1 }
      resolve(usuario) // Sucesso!
    }, 2000) // 2 segundos
  })
}

// Usando a Promise
buscarUsuario()
  .then((usuario) => {
    console.log("Usuário encontrado:", usuario)
  })
  .catch((erro) => {
    console.log("Erro:", erro)
  })

console.log("Buscando usuário...") // Executa primeiro!`,
        },
        {
          id: '8-async-await',
          type: 'text',
          content: `<h3>Async/Await ⭐</h3>
<p>Forma <strong>mais limpa</strong> de trabalhar com Promises. É como escrever código síncrono!</p>`,
        },
        {
          id: '8-async-await-code',
          type: 'example',
          content: `// Função assíncrona
const buscarDados = async () => {
  console.log("Buscando...")

  // await "espera" a Promise resolver
  const usuario = await buscarUsuario()
  console.log("Usuário:", usuario.nome)

  return usuario
}

// Chamar função async
buscarDados()

// Com try/catch para erros
const buscarComErro = async () => {
  try {
    const dados = await buscarUsuario()
    console.log(dados)
  } catch (erro) {
    console.log("Erro ao buscar:", erro)
  }
}`,
        },
        {
          id: '8-fetch',
          type: 'text',
          content: `<h3>Fetch API - Buscar Dados</h3>
<p>Use <code>fetch()</code> para buscar dados de APIs:</p>`,
        },
        {
          id: '8-fetch-code',
          type: 'code',
          content: `// Buscar dados de uma API
const buscarPosts = async () => {
  try {
    // fetch retorna uma Promise
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1')

    // .json() também retorna Promise
    const post = await response.json()

    console.log(post.title)
    return post
  } catch (erro) {
    console.log("Erro:", erro)
  }
}

buscarPosts()

// Versão com .then()
fetch('https://api.exemplo.com/dados')
  .then(response => response.json())
  .then(dados => console.log(dados))
  .catch(erro => console.log(erro))`,
        },
        {
          id: '8-tip',
          type: 'tip',
          content: `<strong>Em Vue:</strong> Você usará async/await para buscar dados de APIs nos seus componentes!`,
        },
        {
          id: '8-promise-all',
          type: 'text',
          content: `<h3>Promise.all() - Múltiplas Promises</h3>
<p>Execute várias Promises em paralelo:</p>`,
        },
        {
          id: '8-promise-all-code',
          type: 'example',
          content: `// Múltiplas requisições em paralelo
const buscarTudo = async () => {
  try {
    const [usuarios, posts, comentarios] = await Promise.all([
      fetch('/api/usuarios').then(r => r.json()),
      fetch('/api/posts').then(r => r.json()),
      fetch('/api/comentarios').then(r => r.json())
    ])

    console.log("Tudo carregado!")
    return { usuarios, posts, comentarios }
  } catch (erro) {
    console.log("Alguma requisição falhou:", erro)
  }
}`,
        },
      ],
      exercises: [
        {
          id: 'ex-8-1',
          title: 'Promise Básica',
          description: 'Crie uma Promise que resolve após 1 segundo',
          initialCode: `// Crie função que retorna Promise
// que resolve com "Concluído!" após 1 segundo

const esperarUmSegundo = () => {
  // Implemente
}

esperarUmSegundo().then(msg => console.log(msg))
`,
          solution: `const esperarUmSegundo = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Concluído!")
    }, 1000)
  })
}

esperarUmSegundo().then(msg => console.log(msg))`,
          hints: ['Use new Promise()', 'setTimeout para atrasar', 'resolve(valor)'],
          validation: { type: 'output', expected: 'Concluído' },
        },
        {
          id: 'ex-8-2',
          title: 'Async/Await',
          description: 'Converta código com .then() para async/await',
          initialCode: `// Este código usa .then()
// Reescreva usando async/await

fetch('https://jsonplaceholder.typicode.com/users/1')
  .then(response => response.json())
  .then(user => console.log(user.name))
  .catch(erro => console.log(erro))

// const buscarUsuario = async () => {
//   ...
// }
`,
          solution: `const buscarUsuario = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users/1')
    const user = await response.json()
    console.log(user.name)
  } catch (erro) {
    console.log(erro)
  }
}

buscarUsuario()`,
          hints: ['Declare async function', 'Use await no fetch', 'Use try/catch'],
          validation: { type: 'output', expected: 'Leanne' },
        },
      ],
      project: {
        id: 'buscador-api',
        title: 'Buscador de Dados API',
        description: 'Busque e exiba dados de API pública',
        objectives: [
          'Função para buscar usuários',
          'Função para buscar posts do usuário',
          'Tratamento de erros',
          'Promise.all para buscar múltiplos dados',
        ],
        starterCode: `// API: https://jsonplaceholder.typicode.com

// Buscar usuário por ID
const buscarUsuario = async (id) => {
  // Implemente
}

// Buscar posts do usuário
const buscarPosts = async (userId) => {
  // Implemente
}

// Buscar tudo de uma vez
const buscarPerfilCompleto = async (id) => {
  // Use Promise.all
}

buscarPerfilCompleto(1)`,
        hints: [
          'fetch(\`url/\${id}\`)',
          'await response.json()',
          'try/catch para erros',
          'Promise.all([promise1, promise2])',
        ],
        solution: `const buscarUsuario = async (id) => {
  try {
    const response = await fetch(\`https://jsonplaceholder.typicode.com/users/\${id}\`)
    return await response.json()
  } catch (erro) {
    console.error("Erro ao buscar usuário:", erro)
  }
}

const buscarPosts = async (userId) => {
  try {
    const response = await fetch(\`https://jsonplaceholder.typicode.com/posts?userId=\${userId}\`)
    return await response.json()
  } catch (erro) {
    console.error("Erro ao buscar posts:", erro)
  }
}

const buscarPerfilCompleto = async (id) => {
  try {
    const [usuario, posts] = await Promise.all([
      buscarUsuario(id),
      buscarPosts(id)
    ])

    console.log("=== Perfil Completo ===")
    console.log("Nome:", usuario.name)
    console.log("Email:", usuario.email)
    console.log("Total de posts:", posts.length)

    return { usuario, posts }
  } catch (erro) {
    console.error("Erro:", erro)
  }
}

buscarPerfilCompleto(1)`,
      },
    },
  ],
  quiz: {
    id: 'quiz-javascript-completo',
    title: 'Quiz: JavaScript Fundamentos Completo',
    passingScore: 70,
    questions: [
      {
        id: 'q1',
        question: 'Qual é a diferença entre let e const?',
        options: [
          'Não há diferença',
          'let pode ser reatribuído, const não',
          'const pode ser reatribuído, let não',
          'let é para números, const é para texto',
        ],
        correctAnswer: 1,
        explanation:
          'let permite reatribuir o valor, enquanto const cria uma constante que não pode ser reatribuída.',
      },
      {
        id: 'q2',
        question: 'Qual operador devemos usar para comparar igualdade?',
        options: ['=', '==', '===', '=>'],
        correctAnswer: 2,
        explanation:
          'Sempre use === (igualdade estrita) que compara valor E tipo. O == pode dar resultados inesperados.',
      },
      {
        id: 'q3',
        question: 'Qual é o índice do primeiro elemento de um array?',
        options: ['1', '0', '-1', 'Depende do array'],
        correctAnswer: 1,
        explanation: 'Em JavaScript (e na maioria das linguagens), arrays começam no índice 0.',
      },
      {
        id: 'q4',
        question: 'Qual a sintaxe correta de uma arrow function?',
        options: ['function(x) => x * 2', '(x) => x * 2', 'x => return x * 2', '=> (x) { x * 2 }'],
        correctAnswer: 1,
        explanation: 'Arrow functions usam () para parâmetros, => e expressão ou bloco {}.',
      },
      {
        id: 'q5',
        question: 'O que o método map() faz?',
        options: [
          'Filtra elementos do array',
          'Cria novo array transformando cada elemento',
          'Retorna o primeiro elemento encontrado',
          'Soma todos os elementos',
        ],
        correctAnswer: 1,
        explanation:
          'map() cria um novo array aplicando uma função a cada elemento do array original.',
      },
      {
        id: 'q6',
        question: 'Como acessar a propriedade "nome" de um objeto?',
        options: ['objeto[nome]', 'objeto->nome', 'objeto.nome ou objeto["nome"]', 'nome.objeto'],
        correctAnswer: 2,
        explanation: 'Use notação de ponto (objeto.nome) ou colchetes (objeto["nome"]).',
      },
      {
        id: 'q7',
        question: 'O que faz o operador spread (...)?',
        options: [
          'Multiplica valores',
          'Espalha elementos de array/objeto',
          'Cria loops',
          'Compara valores',
        ],
        correctAnswer: 1,
        explanation:
          'Spread operator (...) espalha elementos, útil para copiar/mesclar arrays e objetos.',
      },
      {
        id: 'q8',
        question: 'Para que serve async/await?',
        options: [
          'Criar loops assíncronos',
          'Trabalhar com Promises de forma mais legível',
          'Parar a execução do programa',
          'Criar funções síncronas',
        ],
        correctAnswer: 1,
        explanation: 'async/await torna o código assíncrono mais legível, como se fosse síncrono.',
      },
      {
        id: 'q9',
        question: 'Como criar template literal?',
        options: [
          '"texto " + variavel',
          "'texto ' + variavel",
          '`texto ${variavel}`',
          'texto (variavel)',
        ],
        correctAnswer: 2,
        explanation: 'Template literals usam crases (`) e ${} para interpolação de variáveis.',
      },
      {
        id: 'q10',
        question: 'O que filter() retorna?',
        options: [
          'Primeiro elemento que passa no teste',
          'Novo array com elementos que passam no teste',
          'True ou false',
          'Um único valor',
        ],
        correctAnswer: 1,
        explanation: 'filter() retorna novo array contendo apenas elementos que passam no teste.',
      },
    ],
  },
}
