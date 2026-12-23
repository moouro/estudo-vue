import type { Module } from '../../types'

export const vueBasicsModule: Module = {
  id: 'vue-basics',
  title: 'Vue 3 Fundamentos',
  description: 'Aprenda o framework progressivo para construir interfaces',
  icon: 'layers',
  sections: [
    // SEÇÃO 1: COMPOSITION API
    {
      id: 'composition-api',
      title: 'Setup e Composition API',
      description: 'A nova forma de escrever componentes Vue',
      content: [
        {
          id: '1-intro',
          type: 'text',
          content: `<h2>Composition API</h2>
<p>A <strong>Composition API</strong> é a forma moderna de organizar código Vue 3. Ela oferece:</p>
<ul>
  <li>Melhor reutilização de lógica</li>
  <li>TypeScript nativo</li>
  <li>Código mais organizado e legível</li>
  <li>Performance otimizada</li>
</ul>
<p>Ao invés da Options API (data, methods, computed), usamos <code>script setup</code> com imports diretos.</p>`,
        },
        {
          id: '1-setup',
          type: 'code',
          content: `<script setup lang="ts">
import { ref } from 'vue'

// Estado reativo - qualquer mudança atualiza a UI automaticamente
const contador = ref(0)
const mensagem = ref('Olá Vue!')

// Funções - acessíveis diretamente no template
function incrementar() {
  contador.value++ // .value para acessar/modificar refs
}

function mudarMensagem() {
  mensagem.value = 'Vue é incrível!'
}
</script>

<template>
  <div>
    <h1>{{ mensagem }}</h1>
    <button @click="incrementar">Contador: {{ contador }}</button>
    <button @click="mudarMensagem">Mudar Mensagem</button>
  </div>
</template>`,
        },
        {
          id: '1-ref',
          type: 'text',
          content: `<h3>ref vs reactive</h3>
<p>Vue 3 oferece duas formas principais de criar estado reativo:</p>
<ul>
  <li><code>ref()</code> - Para valores primitivos (string, number, boolean)</li>
  <li><code>reactive()</code> - Para objetos e arrays</li>
</ul>`,
        },
        {
          id: '1-ref-code',
          type: 'example',
          content: `import { ref, reactive } from 'vue'

// Correto: ref - para primitivos
const nome = ref("Ana")
const idade = ref(25)
const ativo = ref(true)

// Acesso e modificação com .value
console.log(nome.value) // "Ana"
nome.value = "Maria"

// Correto: reactive - para objetos
const usuario = reactive({
  nome: "João",
  idade: 25,
  endereco: {
    cidade: "São Paulo"
  }
})

// Sem .value! Acesso direto
console.log(usuario.nome) // "João"
usuario.idade = 26
usuario.endereco.cidade = "Rio"

// Evite: não use reactive para primitivos
const count = reactive(0) // ERRADO!
const count = ref(0) // Correto`,
        },
        {
          id: '1-tip',
          type: 'tip',
          content: `<strong>Dica:</strong> Use <code>ref()</code> para tudo e você nunca vai errar! O reactive() é útil quando tem muitas propriedades relacionadas em um objeto.`,
        },
      ],
      exercises: [
        {
          id: 'ex-vue-1',
          title: 'Criar Estado Reativo',
          description: 'Crie uma ref chamada "mensagem" com o valor "Olá Vue!"',
          initialCode: `import { ref } from 'vue'\n\n// Crie a ref aqui`,
          solution: `import { ref } from 'vue'\n\nconst mensagem = ref("Olá Vue!")`,
          hints: ['Use ref() importado do vue', 'const mensagem = ref(...)'],
          validation: { type: 'output', expected: 'ref' },
        },
        {
          id: 'ex-vue-2',
          title: 'Modificar Ref',
          description: 'Mude o valor de uma ref usando .value',
          initialCode: `const contador = ref(0)\n\n// Incremente o contador`,
          solution: `const contador = ref(0)\n\ncontador.value++\n// ou\ncontador.value = contador.value + 1`,
          hints: ['Use .value para acessar', 'Use ++ ou += 1'],
          validation: { type: 'output', expected: 'value' },
        },
        {
          id: 'ex-vue-3',
          title: 'Objeto Reativo',
          description: 'Crie um objeto reativo com nome e idade',
          initialCode: `import { reactive } from 'vue'\n\n// Crie o objeto aqui`,
          solution: `import { reactive } from 'vue'\n\nconst pessoa = reactive({\n  nome: "João",\n  idade: 25\n})`,
          hints: ['Use reactive({ ... })', 'Propriedades: nome e idade'],
          validation: { type: 'output', expected: 'reactive' },
        },
      ],
      project: {
        id: 'contador-reativo',
        title: 'Contador Interativo',
        description: 'Crie um contador com incremento, decremento e reset',
        objectives: [
          'Criar ref para o contador',
          'Função incrementar (adiciona 1)',
          'Função decrementar (remove 1)',
          'Função resetar (volta para 0)',
        ],
        starterCode: `<script setup lang="ts">
import { ref } from 'vue'

// Crie o contador aqui

// Crie as funções aqui

</script>

<template>
  <div>
    <h2>Contador: {{ /* exiba aqui */ }}</h2>
    <button @click="incrementar">+</button>
    <button @click="decrementar">-</button>
    <button @click="resetar">Reset</button>
  </div>
</template>`,
        hints: [
          'const contador = ref(0)',
          'contador.value++ para incrementar',
          'contador.value-- para decrementar',
          'contador.value = 0 para resetar',
        ],
        solution: `<script setup lang="ts">
import { ref } from 'vue'

const contador = ref(0)

function incrementar() {
  contador.value++
}

function decrementar() {
  contador.value--
}

function resetar() {
  contador.value = 0
}
</script>

<template>
  <div>
    <h2>Contador: {{ contador }}</h2>
    <button @click="incrementar">+</button>
    <button @click="decrementar">-</button>
    <button @click="resetar">Reset</button>
  </div>
</template>`,
      },
    },

    // SEÇÃO 2: REATIVIDADE
    {
      id: 'reatividade',
      title: 'Reatividade: Computed e Watch',
      description: 'Valores calculados e observadores de mudanças',
      content: [
        {
          id: '2-intro',
          type: 'text',
          content: `<h2>Computed Properties</h2>
<p><strong>Computed</strong> são valores derivados que se recalculam automaticamente quando suas dependências mudam.</p>
<p>Use computed quando você precisa <strong>transformar</strong> ou <strong>calcular</strong> algo baseado em outros dados.</p>`,
        },
        {
          id: '2-computed-code',
          type: 'code',
          content: `<script setup lang="ts">
import { ref, computed } from 'vue'

const preco = ref(100)
const quantidade = ref(2)

// Computed - recalcula automaticamente quando preco ou quantidade mudam
const total = computed(() => {
  return preco.value * quantidade.value
})

// Computed com lógica mais complexa
const descricao = computed(() => {
  if (quantidade.value > 10) {
    return 'Pedido grande!'
  } else if (quantidade.value > 5) {
    return 'Pedido médio'
  }
  return 'Pedido pequeno'
})
</script>

<template>
  <div>
    <p>Preço: R$ {{ preco }}</p>
    <p>Quantidade: {{ quantidade }}</p>
    <h3>Total: R$ {{ total }}</h3>
    <p>{{ descricao }}</p>
  </div>
</template>`,
        },
        {
          id: '2-computed-vs-methods',
          type: 'text',
          content: `<h3>Computed vs Methods</h3>
<p><strong>Diferença importante:</strong></p>
<ul>
  <li><code>computed</code> - Faz cache! Só recalcula se dependências mudarem</li>
  <li><code>methods</code> - Executa sempre que chamado, sem cache</li>
</ul>`,
        },
        {
          id: '2-example-cache',
          type: 'example',
          content: `// Computed - com cache (melhor performance)
const totalCarrinho = computed(() => {
  console.log('Calculando...')
  return items.value.reduce((sum, item) => sum + item.preco, 0)
})

// Chamado 100x no template, mas só calcula 1 vez!
<template>
  <p>{{ totalCarrinho }}</p>
  <p>{{ totalCarrinho }}</p>
  <p>{{ totalCarrinho }}</p> <!-- Usa cache! -->
</template>

// Method - sem cache
function calcularTotal() {
  console.log('Calculando...')
  return items.value.reduce((sum, item) => sum + item.preco, 0)
}

// Chamado 3x, CALCULA 3x (ineficiente)
<template>
  <p>{{ calcularTotal() }}</p>
  <p>{{ calcularTotal() }}</p>
  <p>{{ calcularTotal() }}</p>
</template>`,
        },
        {
          id: '2-watch',
          type: 'text',
          content: `<h3>Watch - Observando Mudanças</h3>
<p>Use <code>watch</code> quando você precisa <strong>reagir</strong> a mudanças e executar side effects (APIs, localStorage, etc).</p>`,
        },
        {
          id: '2-watch-code',
          type: 'code',
          content: `import { ref, watch } from 'vue'

const busca = ref('')
const resultados = ref([])

// Watch simples - observa uma ref
watch(busca, (novoValor, valorAntigo) => {
  console.log(\`Busca mudou de "\${valorAntigo}" para "\${novoValor}"\`)
  
  // Side effect: chamar API
  fetch(\`/api/search?q=\${novoValor}\`)
    .then(res => res.json())
    .then(data => resultados.value = data)
})

// Watch múltiplas fontes
const nome = ref('')
const idade = ref(0)

watch([nome, idade], ([novoNome, novaIdade]) => {
  console.log(\`Nome: \${novoNome}, Idade: \${novaIdade}\`)
})

// Watch com opções
watch(contador, (novo) => {
  localStorage.setItem('contador', novo.toString())
}, { 
  immediate: true // Executa imediatamente ao criar
})`,
        },
        {
          id: '2-tip',
          type: 'tip',
          content: `<strong>Quando usar cada um?</strong><br>
• <code>computed</code> - Transformar dados, filtrar listas, cálculos<br>
• <code>watch</code> - APIs, localStorage, logs, validações assíncronas`,
        },
      ],
      exercises: [
        {
          id: 'ex-comp-1',
          title: 'Criar Computed',
          description: 'Crie um computed que retorna o dobro de um número',
          initialCode: `const numero = ref(5)\n\n// Crie computed "dobro"`,
          solution: `const numero = ref(5)\n\nconst dobro = computed(() => numero.value * 2)`,
          hints: ['Use computed(() => ...)', 'Multiplique por 2'],
          validation: { type: 'output', expected: 'computed' },
        },
        {
          id: 'ex-comp-2',
          title: 'Filtrar Lista',
          description: 'Crie computed para filtrar lista por busca',
          initialCode: `const items = ref(['maçã', 'banana', 'uva'])\nconst busca = ref('')\n\n// Crie computed "itemsFiltrados"`,
          solution: `const items = ref(['maçã', 'banana', 'uva'])\nconst busca = ref('')\n\nconst itemsFiltrados = computed(() => {\n  return items.value.filter(item => \n    item.includes(busca.value)\n  )\n})`,
          hints: ['Use .filter()', 'Verifique se inclui busca.value'],
          validation: { type: 'output', expected: 'filter' },
        },
        {
          id: 'ex-watch-1',
          title: 'Watch Simples',
          description: 'Observe mudanças em uma ref e logue no console',
          initialCode: `const nome = ref('João')\n\n// Adicione watch`,
          solution: `const nome = ref('João')\n\nwatch(nome, (novo) => {\n  console.log('Nome mudou para:', novo)\n})`,
          hints: ['watch(fonte, callback)', 'callback recebe novo valor'],
          validation: { type: 'output', expected: 'watch' },
        },
      ],
      project: {
        id: 'calculadora-preco',
        title: 'Calculadora de Preço com Desconto',
        description: 'Sistema de cálculo com preço, quantidade e desconto',
        objectives: [
          'Refs para preço, quantidade e porcentagem de desconto',
          'Computed para subtotal (preço × quantidade)',
          'Computed para valor do desconto',
          'Computed para total final',
          'Watch para salvar no localStorage',
        ],
        starterCode: `<script setup lang="ts">
import { ref, computed, watch } from 'vue'

// Crie as refs aqui

// Crie os computeds aqui

// Adicione watch para localStorage

</script>

<template>
  <div>
    <h2>Calculadora de Preço</h2>
    <!-- Adicione inputs aqui -->
    
    <h3>Subtotal: R$ {{ /* ... */ }}</h3>
    <h3>Desconto: R$ {{ /* ... */ }}</h3>
    <h3>Total: R$ {{ /* ... */ }}</h3>
  </div>
</template>`,
        hints: [
          'const preco = ref(100)',
          'const subtotal = computed(() => preco.value * quantidade.value)',
          'const valorDesconto = computed(() => subtotal.value * (desconto.value / 100))',
          'const total = computed(() => subtotal.value - valorDesconto.value)',
        ],
        solution: `<script setup lang="ts">
import { ref, computed, watch } from 'vue'

const preco = ref(100)
const quantidade = ref(1)
const desconto = ref(10)

const subtotal = computed(() => preco.value * quantidade.value)
const valorDesconto = computed(() => subtotal.value * (desconto.value / 100))
const total = computed(() => subtotal.value - valorDesconto.value)

watch([preco, quantidade, desconto], () => {
  localStorage.setItem('calculadora', JSON.stringify({
    preco: preco.value,
    quantidade: quantidade.value,
    desconto: desconto.value
  }))
})
</script>

<template>
  <div>
    <h2>Calculadora de Preço</h2>
    <input v-model.number="preco" type="number" placeholder="Preço" />
    <input v-model.number="quantidade" type="number" placeholder="Qtd" />
    <input v-model.number="desconto" type="number" placeholder="Desconto %" />
    
    <h3>Subtotal: R$ {{ subtotal.toFixed(2) }}</h3>
    <h3>Desconto: R$ {{ valorDesconto.toFixed(2) }}</h3>
    <h3>Total: R$ {{ total.toFixed(2) }}</h3>
  </div>
</template>`,
      },
    },

    // SEÇÃO 3: LIFECYCLE HOOKS
    {
      id: 'lifecycle',
      title: 'Lifecycle Hooks',
      description: 'Ciclo de vida dos componentes Vue',
      content: [
        {
          id: '3-intro',
          type: 'text',
          content: `<h2>Lifecycle Hooks</h2>
<p>Lifecycle hooks permitem executar código em momentos específicos do componente:</p>
<ul>
  <li><code>onMounted</code> - Após componente ser adicionado à DOM</li>
  <li><code>onUpdated</code> - Após componente atualizar</li>
  <li><code>onUnmounted</code> - Antes de componente ser removido</li>
  <li><code>onBeforeMount</code>, <code>onBeforeUpdate</code>, <code>onBeforeUnmount</code></li>
</ul>`,
        },
        {
          id: '3-mounted',
          type: 'code',
          content: `<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const dados = ref([])
const intervalo = ref<number | null>(null)

// onMounted - executa APÓS componente estar na DOM
onMounted(() => {
  console.log('Componente montado!')
  
  // Buscar dados da API
  fetch('/api/dados')
    .then(res => res.json())
    .then(data => dados.value = data)
  
  // Iniciar timer
  intervalo.value = setInterval(() => {
    console.log('Timer rodando...')
  }, 1000)
  
  // Acessar elementos DOM
  document.title = 'Minha App Vue'
})

// onUnmounted - limpeza ANTES de destruir
onUnmounted(() => {
  console.log('Componente sendo destruído')
  
  // Limpar timers
  if (intervalo.value) {
    clearInterval(intervalo.value)
  }
  
  // Remover event listeners, etc
})
</script>`,
        },
        {
          id: '3-exemplo-real',
          type: 'example',
          content: `// Exemplo real: componente de Timer
<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const segundos = ref(0)
let intervalId: number

onMounted(() => {
  // Inicia quando componente aparece
  intervalId = setInterval(() => {
    segundos.value++
  }, 1000)
})

onUnmounted(() => {
  // Para quando componente desaparece
  clearInterval(intervalId)
})
</script>

<template>
  <div>Timer: {{ segundos }}s</div>
</template>`,
        },
        {
          id: '3-order',
          type: 'text',
          content: `<h3>Ordem de Execução</h3>
<p>Os hooks são executados nesta ordem:</p>
<ol>
  <li><code>setup()</code> - código do script setup</li>
  <li><code>onBeforeMount()</code> - antes de adicionar à DOM</li>
  <li><code>onMounted()</code> (mais usado) - após adicionar à DOM</li>
  <li><code>onBeforeUpdate()</code> - antes de atualizar</li>
  <li><code>onUpdated()</code> - após atualizar</li>
  <li><code>onBeforeUnmount()</code> - antes de remover</li>
  <li><code>onUnmounted()</code> (mais usado) - após remover</li>
</ol>`,
        },
        {
          id: '3-warning',
          type: 'warning',
          content: `<strong>Importante:</strong> Sempre limpe side effects no <code>onUnmounted</code>! Timers, event listeners e subscriptions que não são limpos causam memory leaks.`,
        },
      ],
      exercises: [
        {
          id: 'ex-life-1',
          title: 'onMounted Básico',
          description: 'Use onMounted para logar "Componente pronto!"',
          initialCode: `import { onMounted } from 'vue'\n\n// Adicione onMounted aqui`,
          solution: `import { onMounted } from 'vue'\n\nonMounted(() => {\n  console.log('Componente pronto!')\n})`,
          hints: ['onMounted(() => { ... })', 'Use console.log()'],
          validation: { type: 'output', expected: 'onMounted' },
        },
        {
          id: 'ex-life-2',
          title: 'Limpar Interval',
          description: 'Crie interval e limpe no onUnmounted',
          initialCode: `import { onMounted, onUnmounted } from 'vue'\n\nlet intervalId: number\n\n// Crie e limpe o interval`,
          solution: `import { onMounted, onUnmounted } from 'vue'\n\nlet intervalId: number\n\nonMounted(() => {\n  intervalId = setInterval(() => {\n    console.log('tick')\n  }, 1000)\n})\n\nonUnmounted(() => {\n  clearInterval(intervalId)\n})`,
          hints: ['setInterval no onMounted', 'clearInterval no onUnmounted'],
          validation: { type: 'output', expected: 'clearInterval' },
        },
      ],
      project: {
        id: 'cronometro',
        title: 'Cronômetro Completo',
        description: 'Cronômetro com start, pause, reset e formatação',
        objectives: [
          'Ref para segundos decorridos',
          'Computed para formatar MM:SS',
          'onMounted para iniciar automático (opcional)',
          'onUnmounted para limpar interval',
          'Botões start, pause, reset',
        ],
        starterCode: `<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

// Estado
const segundos = ref(0)
const rodando = ref(false)
let intervalId: number | null = null

// Computed para formatar tempo

// Funções de controle

// Lifecycle hooks

</script>

<template>
  <div>
    <h1>Cronômetro</h1>
    <h2>{{ /* tempo formatado */ }}</h2>
    <button>Start</button>
    <button>Pause</button>
    <button>Reset</button>
  </div>
</template>`,
        hints: [
          'const minutos = Math.floor(segundos.value / 60)',
          'const segs = segundos.value % 60',
          'String.padStart(2, "0") para 01, 02...',
          'setInterval(() => segundos.value++, 1000)',
        ],
        solution: `<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'

const segundos = ref(0)
const rodando = ref(false)
let intervalId: number | null = null

const tempoFormatado = computed(() => {
  const mins = Math.floor(segundos.value / 60)
  const segs = segundos.value % 60
  return \`\${String(mins).padStart(2, '0')}:\${String(segs).padStart(2, '0')}\`
})

function iniciar() {
  if (!rodando.value) {
    rodando.value = true
    intervalId = setInterval(() => {
      segundos.value++
    }, 1000)
  }
}

function pausar() {
  rodando.value = false
  if (intervalId) clearInterval(intervalId)
}

function resetar() {
  pausar()
  segundos.value = 0
}

onUnmounted(() => {
  if (intervalId) clearInterval(intervalId)
})
</script>

<template>
  <div>
    <h1>Cronômetro</h1>
    <h2>{{ tempoFormatado }}</h2>
    <button @click="iniciar" :disabled="rodando">Start</button>
    <button @click="pausar" :disabled="!rodando">Pause</button>
    <button @click="resetar">Reset</button>
  </div>
</template>`,
      },
    },

    // SEÇÃO 4: PROPS E EVENTS
    {
      id: 'props-events',
      title: 'Props e Events',
      description: 'Comunicação entre componentes',
      content: [
        {
          id: '4-intro',
          type: 'text',
          content: `<h2>Props e Events</h2>
<p>Componentes se comunicam através de:</p>
<ul>
  <li><strong>Props</strong> - Dados fluem do PAI → FILHO</li>
  <li><strong>Events</strong> - Eventos fluem do FILHO → PAI</li>
</ul>
<p>Isso cria um fluxo de dados <strong>unidirecional</strong> e previsível.</p>`,
        },
        {
          id: '4-props',
          type: 'code',
          content: `<!-- Componente Filho: BotaoPrimario.vue -->
<script setup lang="ts">
// Definir props com TypeScript
defineProps<{
  texto: string
  desabilitado?: boolean // ? = opcional
  variante?: 'primary' | 'secondary'
}>()
</script>

<template>
  <button 
    :class="variante" 
    :disabled="desabilitado"
  >
    {{ texto }}
  </button>
</template>

<!-- Componente Pai: App.vue -->
<script setup lang="ts">
import BotaoPrimario from './BotaoPrimario.vue'
</script>

<template>
  <BotaoPrimario 
    texto="Clique Aqui" 
    variante="primary"
  />
  <BotaoPrimario 
    texto="Desabilitado" 
    :desabilitado="true"
  />
</template>`,
        },
        {
          id: '4-props-default',
          type: 'example',
          content: `// Props com valores padrão
interface Props {
  titulo: string
  subtitulo?: string
  ativo?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  subtitulo: 'Sem subtítulo',
  ativo: true
})

// Acessando props
console.log(props.titulo)
console.log(props.ativo)`,
        },
        {
          id: '4-events',
          type: 'text',
          content: `<h3>Events - Emitir Eventos</h3>
<p>Quando o filho precisa <strong>notificar</strong> o pai sobre algo, ele emite um evento.</p>`,
        },
        {
          id: '4-events-code',
          type: 'code',
          content: `<!-- Componente Filho: Contador.vue -->
<script setup lang="ts">
import { ref } from 'vue'

// Definir eventos que este componente pode emitir
const emit = defineEmits<{
  (e: 'incrementou', valor: number): void
  (e: 'resetou'): void
}>()

const count = ref(0)

function incrementar() {
  count.value++
  // Emitir evento para o pai
  emit('incrementou', count.value)
}

function resetar() {
  count.value = 0
  emit('resetou')
}
</script>

<template>
  <div>
    <p>Contador: {{ count }}</p>
    <button @click="incrementar">+1</button>
    <button @click="resetar">Reset</button>
  </div>
</template>

<!-- Componente Pai: App.vue -->
<script setup lang="ts">
function aoIncrementar(novoValor: number) {
  console.log('Contador incrementou para:', novoValor)
}

function aoResetar() {
  console.log('Contador foi resetado!')
}
</script>

<template>
  <Contador 
    @incrementou="aoIncrementar"
    @resetou="aoResetar"
  />
</template>`,
        },
        {
          id: '4-v-model',
          type: 'text',
          content: `<h3>v-model em Componentes</h3>
<p><code>v-model</code> é um atalho para prop + event. Você pode criar seus próprios inputs customizados!</p>`,
        },
        {
          id: '4-v-model-code',
          type: 'example',
          content: `<!-- InputCustomizado.vue -->
<script setup lang="ts">
defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()
</script>

<template>
  <input 
    :value="modelValue"
    @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  />
</template>

<!-- Uso no pai -->
<InputCustomizado v-model="nome" />

<!-- É equivalente a: -->
<InputCustomizado 
  :modelValue="nome"
  @update:modelValue="nome = $event"
/>`,
        },
        {
          id: '4-tip',
          type: 'tip',
          content: `<strong>Regra de Ouro:</strong> Nunca modifique props diretamente! Props são <strong>read-only</strong>. Para mudar, emita um evento para o pai fazer a mudança.`,
        },
      ],
      exercises: [
        {
          id: 'ex-props-1',
          title: 'Definir Props',
          description: 'Defina props tipadas para um Card: titulo e descricao',
          initialCode: `// Card.vue\n// Defina as props aqui`,
          solution: `defineProps<{\n  titulo: string\n  descricao: string\n}>()`,
          hints: ['Use defineProps<{ ... }>()', 'Ambas são strings obrigatórias'],
          validation: { type: 'output', expected: 'defineProps' },
        },
        {
          id: 'ex-emit-1',
          title: 'Emitir Evento',
          description: 'Emita um evento "salvou" com um valor',
          initialCode: `const emit = defineEmits<{\n  (e: 'salvou', valor: string): void\n}>()\n\n// Emita o evento`,
          solution: `const emit = defineEmits<{\n  (e: 'salvou', valor: string): void\n}>()\n\nemit('salvou', 'dados importantes')`,
          hints: ['Use emit()', 'Primeiro parâmetro: nome do evento'],
          validation: { type: 'output', expected: 'emit' },
        },
      ],
      project: {
        id: 'todo-components',
        title: 'Todo List com Componentes',
        description: 'Lista de tarefas usando props e events',
        objectives: [
          'Componente TodoItem com props (texto, completo)',
          'Event para marcar como completo',
          'Event para deletar',
          'Componente pai gerencia a lista',
          'Input para adicionar novos',
        ],
        starterCode: `<!-- TodoItem.vue -->
<script setup lang="ts">
// Defina props e emits aqui

</script>

<template>
  <div class="todo-item">
    <!-- Renderize aqui -->
  </div>
</template>

<!-- App.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import TodoItem from './TodoItem.vue'

interface Todo {
  id: number
  texto: string
  completo: boolean
}

const todos = ref<Todo[]>([])
const novoTodo = ref('')

// Funções aqui

</script>

<template>
  <div>
    <input v-model="novoTodo" @keyup.enter="adicionarTodo" />
    <TodoItem 
      v-for="todo in todos"
      :key="todo.id"
    />
  </div>
</template>`,
        hints: [
          'Props: texto, completo, id',
          'Events: completar, deletar',
          'emit("completar", props.id)',
          'todos.find(t => t.id === id)',
        ],
        solution: `<!-- TodoItem.vue -->
<script setup lang="ts">
const props = defineProps<{
  id: number
  texto: string
  completo: boolean
}>()

const emit = defineEmits<{
  (e: 'completar', id: number): void
  (e: 'deletar', id: number): void
}>()
</script>

<template>
  <div class="todo-item" :class="{ completo }">
    <input 
      type="checkbox" 
      :checked="completo"
      @change="emit('completar', id)"
    />
    <span>{{ texto }}</span>
    <button @click="emit('deletar', id)">Excluir</button>
  </div>
</template>

<!-- App.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import TodoItem from './TodoItem.vue'

interface Todo {
  id: number
  texto: string
  completo: boolean
}

const todos = ref<Todo[]>([])
const novoTodo = ref('')
let proximoId = 1

function adicionarTodo() {
  if (novoTodo.value.trim()) {
    todos.value.push({
      id: proximoId++,
      texto: novoTodo.value,
      completo: false
    })
    novoTodo.value = ''
  }
}

function toggleCompleto(id: number) {
  const todo = todos.value.find(t => t.id === id)
  if (todo) todo.completo = !todo.completo
}

function deletarTodo(id: number) {
  todos.value = todos.value.filter(t => t.id !== id)
}
</script>

<template>
  <div>
    <h1>Todo List</h1>
    <input 
      v-model="novoTodo" 
      @keyup.enter="adicionarTodo"
      placeholder="Nova tarefa..."
    />
    <TodoItem 
      v-for="todo in todos"
      :key="todo.id"
      :id="todo.id"
      :texto="todo.texto"
      :completo="todo.completo"
      @completar="toggleCompleto"
      @deletar="deletarTodo"
    />
  </div>
</template>`,
      },
    },

    // SEÇÃO 5: DIRETIVAS
    {
      id: 'diretivas',
      title: 'Diretivas Vue',
      description: 'v-if, v-for, v-model, v-bind e mais',
      content: [
        {
          id: '5-intro',
          type: 'text',
          content: `<h2>Diretivas Vue</h2>
<p>Diretivas são atributos especiais que começam com <code>v-</code> e adicionam comportamento reativo ao template.</p>
<p>As principais diretivas são:</p>
<ul>
  <li><code>v-if</code> / <code>v-else</code> / <code>v-show</code> - Renderização condicional</li>
  <li><code>v-for</code> - Listas e loops</li>
  <li><code>v-model</code> - Two-way binding</li>
  <li><code>v-bind</code> (ou <code>:</code>) - Bind dinâmico de atributos</li>
  <li><code>v-on</code> (ou <code>@</code>) - Event listeners</li>
</ul>`,
        },
        {
          id: '5-v-if',
          type: 'code',
          content: `<script setup lang="ts">
import { ref } from 'vue'

const logado = ref(false)
const papel = ref<'admin' | 'user' | 'guest'>('guest')
const idade = ref(20)
</script>

<template>
  <!-- v-if: adiciona/remove do DOM -->
  <div v-if="logado">
    Bem-vindo de volta!
  </div>
  <div v-else>
    Por favor, faça login
  </div>

  <!-- v-else-if: múltiplas condições -->
  <div v-if="papel === 'admin'">
    Painel Admin
  </div>
  <div v-else-if="papel === 'user'">
    Área do Usuário
  </div>
  <div v-else>
    Visitante
  </div>

  <!-- v-show: apenas oculta (display: none) -->
  <p v-show="idade >= 18">
    Conteúdo para maiores de 18
  </p>
</template>`,
        },
        {
          id: '5-if-vs-show',
          type: 'text',
          content: `<h3>v-if vs v-show</h3>
<table>
  <tr>
    <th></th>
    <th>v-if</th>
    <th>v-show</th>
  </tr>
  <tr>
    <td>Comportamento</td>
    <td>Remove/adiciona do DOM</td>
    <td>Apenas oculta (CSS)</td>
  </tr>
  <tr>
    <td>Performance inicial</td>
    <td>Melhor (lazy)</td>
    <td>Pior (renderiza tudo)</td>
  </tr>
  <tr>
    <td>Performance toggle</td>
    <td>Pior (recria DOM)</td>
    <td>Melhor (só CSS)</td>
  </tr>
  <tr>
    <td>Quando usar</td>
    <td>Muda raramente</td>
    <td>Muda frequentemente</td>
  </tr>
</table>`,
        },
        {
          id: '5-v-for',
          type: 'code',
          content: `<script setup lang="ts">
import { ref } from 'vue'

const frutas = ref(['Maçã', 'Banana', 'Uva'])

const usuarios = ref([
  { id: 1, nome: 'Ana', idade: 25 },
  { id: 2, nome: 'João', idade: 30 },
  { id: 3, nome: 'Maria', idade: 28 }
])

const config = ref({
  tema: 'escuro',
  idioma: 'pt-BR',
  notificacoes: true
})
</script>

<template>
  <!-- v-for com array simples -->
  <ul>
    <li v-for="(fruta, index) in frutas" :key="index">
      {{ index + 1 }}. {{ fruta }}
    </li>
  </ul>

  <!-- v-for com array de objetos -->
  <div v-for="user in usuarios" :key="user.id">
    <h3>{{ user.nome }}</h3>
    <p>Idade: {{ user.idade }}</p>
  </div>

  <!-- v-for com objetos -->
  <div v-for="(valor, chave) in config" :key="chave">
    {{ chave }}: {{ valor }}
  </div>

  <!-- v-for com range -->
  <span v-for="n in 5" :key="n">{{ n }} </span>
  <!-- Resultado: 1 2 3 4 5 -->
</template>`,
        },
        {
          id: '5-key-warning',
          type: 'warning',
          content: `<strong>Importante:</strong> Sempre use <code>:key</code> em v-for! A key ajuda Vue a rastrear elementos e otimizar re-renderizações. Use ID único, não o index (exceto em listas estáticas).`,
        },
        {
          id: '5-v-model',
          type: 'code',
          content: `<script setup lang="ts">
import { ref } from 'vue'

const nome = ref('')
const aceito = ref(false)
const cor = ref('azul')
const hobbies = ref<string[]>([])
</script>

<template>
  <!-- Input de texto -->
  <input v-model="nome" placeholder="Seu nome" />
  <p>Olá, {{ nome }}!</p>

  <!-- Checkbox -->
  <input type="checkbox" v-model="aceito" id="termos" />
  <label for="termos">Aceito os termos</label>

  <!-- Radio buttons -->
  <input type="radio" v-model="cor" value="azul" /> Azul
  <input type="radio" v-model="cor" value="vermelho" /> Vermelho
  <p>Cor selecionada: {{ cor }}</p>

  <!-- Checkboxes múltiplos -->
  <input type="checkbox" v-model="hobbies" value="ler" /> Ler
  <input type="checkbox" v-model="hobbies" value="code" /> Programar
  <p>Hobbies: {{ hobbies.join(', ') }}</p>

  <!-- Select -->
  <select v-model="cor">
    <option value="azul">Azul</option>
    <option value="vermelho">Vermelho</option>
    <option value="verde">Verde</option>
  </select>
</template>`,
        },
        {
          id: '5-modifiers',
          type: 'example',
          content: `<!-- Modificadores do v-model -->

<!-- .number - converte para número -->
<input v-model.number="idade" type="number" />

<!-- .trim - remove espaços -->
<input v-model.trim="nome" />

<!-- .lazy - sincroniza no blur, não no input -->
<input v-model.lazy="descricao" />

<!-- Modificadores de eventos -->
<button @click.prevent="enviar">Enviar</button> <!-- preventDefault -->
<div @click.stop="fechar">X</div> <!-- stopPropagation -->
<form @submit.prevent="salvar">...</form> <!-- prevent submit -->
<input @keyup.enter="buscar" /> <!-- apenas Enter -->
<input @keyup.ctrl.s="salvar" /> <!-- Ctrl+S -->`,
        },
        {
          id: '5-v-bind',
          type: 'code',
          content: `<script setup lang="ts">
import { ref, computed } from 'vue'

const imgUrl = ref('/logo.png')
const ativo = ref(true)
const tamanho = ref('grande')

const estilos = computed(() => ({
  color: 'blue',
  fontSize: tamanho.value === 'grande' ? '20px' : '14px'
}))
</script>

<template>
  <!-- v-bind:atributo ou :atributo (atalho) -->
  <img :src="imgUrl" alt="Logo" />

  <!-- Bind múltiplos atributos -->
  <button 
    :class="{ ativo }"
    :disabled="!ativo"
    :style="estilos"
  >
    Clique
  </button>

  <!-- Classes dinâmicas -->
  <div :class="['base', { ativo, 'grande': tamanho === 'grande' }]">
    Conteúdo
  </div>

  <!-- Bind de objeto inteiro -->
  <div v-bind="{ id: 'container', 'data-test': 'app' }">
    ...
  </div>
</template>`,
        },
      ],
      exercises: [
        {
          id: 'ex-dir-1',
          title: 'v-if Simples',
          description: 'Mostre mensagem apenas se logado for true',
          initialCode: `const logado = ref(true)\n\n<!-- Template aqui -->`,
          solution: `const logado = ref(true)\n\n<template>\n  <div v-if="logado">Bem-vindo!</div>\n</template>`,
          hints: ['Use v-if="logado"', 'Dentro de um <div>'],
          validation: { type: 'output', expected: 'v-if' },
        },
        {
          id: 'ex-dir-2',
          title: 'v-for com Lista',
          description: 'Renderize lista de nomes',
          initialCode: `const nomes = ref(['Ana', 'João', 'Maria'])\n\n<!-- Renderize aqui -->`,
          solution: `const nomes = ref(['Ana', 'João', 'Maria'])\n\n<template>\n  <ul>\n    <li v-for="nome in nomes" :key="nome">{{ nome }}</li>\n  </ul>\n</template>`,
          hints: ['Use v-for="nome in nomes"', 'Não esqueça :key'],
          validation: { type: 'output', expected: 'v-for' },
        },
        {
          id: 'ex-dir-3',
          title: 'v-model com Input',
          description: 'Crie input com v-model para nome',
          initialCode: `const nome = ref('')\n\n<!-- Input aqui -->`,
          solution: `const nome = ref('')\n\n<template>\n  <input v-model="nome" />\n  <p>{{ nome }}</p>\n</template>`,
          hints: ['v-model="nome"', 'Mostre o valor em <p>'],
          validation: { type: 'output', expected: 'v-model' },
        },
      ],
      project: {
        id: 'filtro-produtos',
        title: 'Sistema de Filtro de Produtos',
        description: 'Lista de produtos com busca, filtro de categoria e ordenação',
        objectives: [
          'Array de produtos (nome, categoria, preco)',
          'Input de busca com v-model',
          'Select para filtrar por categoria',
          'Botões para ordenar por preço',
          'v-for para renderizar lista filtrada',
          'Computed para aplicar filtros',
        ],
        starterCode: `<script setup lang="ts">
import { ref, computed } from 'vue'

interface Produto {
  id: number
  nome: string
  categoria: string
  preco: number
}

const produtos = ref<Produto[]>([
  { id: 1, nome: 'Notebook', categoria: 'eletrônicos', preco: 3000 },
  { id: 2, nome: 'Mouse', categoria: 'eletrônicos', preco: 50 },
  { id: 3, nome: 'Cadeira', categoria: 'móveis', preco: 500 },
  { id: 4, nome: 'Mesa', categoria: 'móveis', preco: 800 },
])

const busca = ref('')
const categoriaFiltro = ref('todas')
const ordem = ref<'asc' | 'desc'>('asc')

// Computed para produtos filtrados

</script>

<template>
  <div>
    <h1>Produtos</h1>
    
    <!-- Filtros aqui -->
    
    <!-- Lista de produtos -->
  </div>
</template>`,
        hints: [
          'Use .filter() para busca e categoria',
          'Use .sort() para ordenação',
          'produto.nome.toLowerCase().includes(busca.value.toLowerCase())',
          'categoriaFiltro === "todas" || produto.categoria === categoriaFiltro',
        ],
        solution: `<script setup lang="ts">
import { ref, computed } from 'vue'

interface Produto {
  id: number
  nome: string
  categoria: string
  preco: number
}

const produtos = ref<Produto[]>([
  { id: 1, nome: 'Notebook', categoria: 'eletrônicos', preco: 3000 },
  { id: 2, nome: 'Mouse', categoria: 'eletrônicos', preco: 50 },
  { id: 3, nome: 'Cadeira', categoria: 'móveis', preco: 500 },
  { id: 4, nome: 'Mesa', categoria: 'móveis', preco: 800 },
])

const busca = ref('')
const categoriaFiltro = ref('todas')
const ordem = ref<'asc' | 'desc'>('asc')

const produtosFiltrados = computed(() => {
  let resultado = produtos.value

  // Filtrar por busca
  if (busca.value) {
    resultado = resultado.filter(p => 
      p.nome.toLowerCase().includes(busca.value.toLowerCase())
    )
  }

  // Filtrar por categoria
  if (categoriaFiltro.value !== 'todas') {
    resultado = resultado.filter(p => p.categoria === categoriaFiltro.value)
  }

  // Ordenar por preço
  resultado = [...resultado].sort((a, b) => {
    return ordem.value === 'asc' ? a.preco - b.preco : b.preco - a.preco
  })

  return resultado
})
</script>

<template>
  <div>
    <h1>Produtos</h1>
    
    <div class="filtros">
      <input v-model="busca" placeholder="Buscar produto..." />
      
      <select v-model="categoriaFiltro">
        <option value="todas">Todas Categorias</option>
        <option value="eletrônicos">Eletrônicos</option>
        <option value="móveis">Móveis</option>
      </select>
      
      <button @click="ordem = 'asc'">Preço ↑</button>
      <button @click="ordem = 'desc'">Preço ↓</button>
    </div>
    
    <div class="produtos">
      <div 
        v-for="produto in produtosFiltrados" 
        :key="produto.id"
        class="produto-card"
      >
        <h3>{{ produto.nome }}</h3>
        <p>{{ produto.categoria }}</p>
        <strong>R$ {{ produto.preco }}</strong>
      </div>
      
      <p v-if="produtosFiltrados.length === 0">
        Nenhum produto encontrado
      </p>
    </div>
  </div>
</template>`,
      },
    },
  ],

  quiz: {
    id: 'quiz-vue-basics',
    title: 'Quiz: Vue 3 Fundamentos',
    passingScore: 70,
    questions: [
      {
        id: 'q1',
        question: 'Para criar estado reativo em Vue 3, usamos:',
        options: ['data()', 'ref() ou reactive()', 'useState()', 'this.state'],
        correctAnswer: 1,
        explanation:
          'No Vue 3 Composition API, usamos ref() para primitivos e reactive() para objetos.',
      },
      {
        id: 'q2',
        question: 'Qual hook executa após o componente ser adicionado à DOM?',
        options: ['onCreated()', 'onMounted()', 'onSetup()', 'onReady()'],
        correctAnswer: 1,
        explanation: 'onMounted() executa depois que o componente foi montado na DOM.',
      },
      {
        id: 'q3',
        question: 'Qual a diferença entre ref e reactive?',
        options: [
          'Não há diferença',
          'ref é para primitivos, reactive para objetos',
          'reactive é mais rápido',
          'ref é deprecated',
        ],
        correctAnswer: 1,
        explanation:
          'ref() é ideal para valores primitivos (strings, números), reactive() para objetos.',
      },
      {
        id: 'q4',
        question: 'Para que serve computed?',
        options: [
          'Criar funções',
          'Criar valores derivados com cache',
          'Observar mudanças',
          'Fazer requisições',
        ],
        correctAnswer: 1,
        explanation:
          'computed cria valores calculados que fazem cache e só recalculam quando dependências mudam.',
      },
      {
        id: 'q5',
        question: 'Qual diretiva usamos para iterar sobre arrays?',
        options: ['v-loop', 'v-for', 'v-each', 'v-iterate'],
        correctAnswer: 1,
        explanation: 'v-for é a diretiva para loops em templates Vue.',
      },
      {
        id: 'q6',
        question: 'Props fluem em qual direção?',
        options: ['Filho → Pai', 'Pai → Filho', 'Ambas direções', 'Não fluem'],
        correctAnswer: 1,
        explanation:
          'Props sempre fluem de cima para baixo (Pai → Filho), criando fluxo unidirecional.',
      },
      {
        id: 'q7',
        question: 'Para comunicar do filho para o pai, usamos:',
        options: ['props', 'emit', 'return', 'callback'],
        correctAnswer: 1,
        explanation: 'Usamos emit() para enviar eventos do filho para o pai.',
      },
      {
        id: 'q8',
        question: 'Qual a diferença entre v-if e v-show?',
        options: [
          'Não há diferença',
          'v-if remove do DOM, v-show apenas oculta',
          'v-show é mais rápido sempre',
          'v-if é deprecated',
        ],
        correctAnswer: 1,
        explanation:
          'v-if adiciona/remove do DOM, v-show apenas alterna display:none (melhor para toggles frequentes).',
      },
      {
        id: 'q9',
        question: 'v-model é um atalho para:',
        options: ['v-bind', 'v-on', ':value + @input', 'v-sync'],
        correctAnswer: 2,
        explanation: 'v-model é açúcar sintático para :value e @input (ou @update:modelValue).',
      },
      {
        id: 'q10',
        question: 'Quando devemos limpar side effects (intervals, listeners)?',
        options: ['onMounted', 'onUnmounted', 'onUpdated', 'Não precisa limpar'],
        correctAnswer: 1,
        explanation: 'Sempre limpe side effects no onUnmounted para evitar memory leaks.',
      },
    ],
  },
}
