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
    {
      id: 'reatividade-avancada',
      title: 'Reatividade avançada',
      description:
        'watchEffect, cleanup de efeitos, shallowRef, readonly, toRef/toValue, markRaw, effectScope e nextTick',
      content: [
        {
          id: 'rea-watch-effect',
          type: 'text',
          content: `<h2>watchEffect versus watch e cleanup</h2>
<p><code>watch</code> exige fonte explícita e entrega valor novo/anterior. <code>watchEffect</code> executa na hora e rastreia automaticamente toda dependência reativa lida de forma síncrona (não rastreia leituras após um <code>await</code>). Para cancelar timers ou requisições antes da próxima execução, use <code>onCleanup</code> ou <code>onWatcherCleanup</code> (Vue 3.5+).</p>`,
        },
        {
          id: 'rea-watch-code',
          type: 'code',
          language: 'ts',
          content: `import { onWatcherCleanup, ref, watchEffect } from 'vue'

const termo = ref('')
const resultados = ref<string[]>([])

watchEffect(() => {
  const q = termo.value.trim()
  if (!q) {
    resultados.value = []
    return
  }

  const controller = new AbortController()
  onWatcherCleanup(() => controller.abort())

  fetch(\`/api/busca?q=\${encodeURIComponent(q)}\`, { signal: controller.signal })
    .then((r) => r.json())
    .then((dados) => {
      resultados.value = dados
    })
    .catch((err) => {
      if (err.name !== 'AbortError') throw err
    })
})`,
        },
        {
          id: 'rea-shallow-readonly',
          type: 'text',
          content: `<h2>shallowRef, shallowReactive, readonly e markRaw</h2>
<ul>
  <li><code>shallowRef</code> / <code>shallowReactive</code>: só tornam reativo o nível de topo (<code>.value</code> ou propriedades diretas). Reduzem custo de proxy em listas grandes ou objetos imutáveis trocados por inteiro.</li>
  <li><code>readonly(obj)</code>: devolve um proxy somente leitura para proteger estado interno exposto por stores ou composables.</li>
  <li><code>markRaw(instancia)</code>: marca um objeto (ex.: instância de mapa, gráfico ou cliente externo) para o Vue nunca envolvê-lo em Proxy.</li>
</ul>`,
        },
        {
          id: 'rea-to-helpers',
          type: 'code',
          language: 'ts',
          content: `import { reactive, toRef, toRefs, toValue, type MaybeRefOrGetter } from 'vue'

const estado = reactive({ pagina: 1, limite: 20 })
const pagina = toRef(estado, 'pagina') // mantém vínculo reativo
const { limite } = toRefs(estado) // desestruturação sem perder reatividade

function normalizar(entrada: MaybeRefOrGetter<string>): string {
  return toValue(entrada).trim().toLowerCase()
}`,
        },
        {
          id: 'rea-scope-nexttick',
          type: 'code',
          language: 'ts',
          content: `import { effectScope, nextTick, onScopeDispose, ref, watch } from 'vue'

// effectScope agrupa efeitos para descarte manual (útil fora de componentes)
const scope = effectScope()
scope.run(() => {
  const contador = ref(0)
  const stop = watch(contador, () => {})
  onScopeDispose(stop)
})
scope.stop()

// nextTick aguarda o lote atual de atualizações ser aplicado ao DOM
async function focarAposMostrar(el: HTMLInputElement | null, visivel: { value: boolean }) {
  visivel.value = true
  await nextTick()
  el?.focus()
}`,
        },
        {
          id: 'rea-tip',
          type: 'tip',
          content: `<strong>Sobre o ciclo de atualização:</strong> o Vue agrupa múltiplas mutações síncronas em um único flush de DOM via microtask. Por isso, ler <code>scrollHeight</code> ou focar um input recém-mostrado exige <code>await nextTick()</code>.`,
        },
      ],
      exercises: [
        {
          id: 'ex-rea-1',
          title: 'Implementar toValue',
          description:
            'Escreva meuToValue(entrada) que resolve: função getter (chama e retorna), objeto com chave value (retorna entrada.value) ou valor direto.',
          initialCode: `function meuToValue(entrada) {
  // Trate função, objeto { value } e primitivo
}

console.log(meuToValue(() => 'getter'), meuToValue({ value: 'ref' }), meuToValue('direto'))`,
          solution: `function meuToValue(entrada) {
  if (typeof entrada === 'function') return entrada()
  if (entrada && typeof entrada === 'object' && 'value' in entrada) return entrada.value
  return entrada
}

console.log(meuToValue(() => 'getter'), meuToValue({ value: 'ref' }), meuToValue('direto'))`,
          hints: [
            'Cheque typeof entrada === "function" primeiro.',
            'Depois verifique se é objeto não-nulo com "value" in entrada.',
          ],
          validation: {
            type: 'output',
            expected: 'getter ref direto',
          },
        },
        {
          id: 'ex-rea-2',
          title: 'Cleanup antes de re-executar efeito',
          description:
            'Complete criarExecutor(efeito) garantindo que a função de cleanup retornada pela execução anterior rode antes da próxima.',
          initialCode: `function criarExecutor(efeito) {
  let cleanup = null
  return function (valor) {
    // Execute cleanup anterior se existir e salve o novo
  }
}

const log = []
const run = criarExecutor((v) => {
  log.push('start:' + v)
  return () => log.push('stop:' + v)
})
run(1)
run(2)
console.log(log.join(','))`,
          solution: `function criarExecutor(efeito) {
  let cleanup = null
  return function (valor) {
    if (cleanup) cleanup()
    cleanup = efeito(valor)
  }
}

const log = []
const run = criarExecutor((v) => {
  log.push('start:' + v)
  return () => log.push('stop:' + v)
})
run(1)
run(2)
console.log(log.join(','))`,
          hints: ['Chame if (cleanup) cleanup() antes de executar efeito(valor).'],
          validation: {
            type: 'output',
            expected: 'start:1,stop:1,start:2',
          },
        },
        {
          id: 'ex-rea-3',
          title: 'Batching de atualizações',
          description:
            'Escreva agendarFlush(fila, tarefa) que só adiciona a tarefa se ainda não estiver na fila, simulando o batching do Vue.',
          initialCode: `function agendarFlush(fila, tarefa) {
  // Evite duplicar tarefa na fila e retorne fila.length
}

const fila = []
agendarFlush(fila, 'render')
console.log(agendarFlush(fila, 'render'))`,
          solution: `function agendarFlush(fila, tarefa) {
  if (!fila.includes(tarefa)) {
    fila.push(tarefa)
  }
  return fila.length
}

const fila = []
agendarFlush(fila, 'render')
console.log(agendarFlush(fila, 'render'))`,
          hints: ['Use if (!fila.includes(tarefa)) fila.push(tarefa).'],
          validation: {
            type: 'output',
            expected: '1',
          },
        },
      ],
      project: {
        id: 'busca-watcheffect-cleanup',
        title: 'Busca com watchEffect, Cleanup e nextTick',
        description:
          'Composable de busca com cancelamento automático de requisições antigas e foco pós-flush',
        objectives: [
          'Aceitar termo como MaybeRefOrGetter<string> usando toValue()',
          'Usar watchEffect + onWatcherCleanup para abortar o fetch anterior',
          'Expor resultados como readonly() e evitar proxy profundo com shallowRef()',
          'Rolar a lista para o topo após await nextTick()',
        ],
        starterCode: `import { onWatcherCleanup, readonly, shallowRef, toValue, watchEffect, type MaybeRefOrGetter } from 'vue'

export function useBusca(termo: MaybeRefOrGetter<string>) {
  const itens = shallowRef<string[]>([])
  const carregando = shallowRef(false)

  // Configure watchEffect com AbortController e cleanup

  return { itens: readonly(itens), carregando: readonly(carregando) }
}`,
        hints: [
          'Leia const q = toValue(termo).trim() de forma síncrona no início do watchEffect.',
          'Registre onWatcherCleanup(() => controller.abort()) antes do fetch.',
        ],
        solution: `import { onWatcherCleanup, readonly, shallowRef, toValue, watchEffect, type MaybeRefOrGetter } from 'vue'

export function useBusca(termo: MaybeRefOrGetter<string>) {
  const itens = shallowRef<string[]>([])
  const carregando = shallowRef(false)
  const erro = shallowRef<string | null>(null)

  watchEffect(() => {
    const q = toValue(termo).trim()
    if (!q) {
      itens.value = []
      erro.value = null
      carregando.value = false
      return
    }

    const controller = new AbortController()
    onWatcherCleanup(() => controller.abort())

    carregando.value = true
    erro.value = null

    fetch(\`/api/busca?q=\${encodeURIComponent(q)}\`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`)
        return res.json() as Promise<string[]>
      })
      .then((data) => {
        itens.value = data
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return
        erro.value = err instanceof Error ? err.message : 'Erro na busca'
      })
      .finally(() => {
        carregando.value = false
      })
  })

  return {
    itens: readonly(itens),
    carregando: readonly(carregando),
    erro: readonly(erro),
  }
}`,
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
    {
      id: 'template-eventos-estilos',
      title: 'Template, eventos e estilos',
      description:
        'Expressões em template, class/style binding, key em listas, modificadores de evento e escopo CSS em SFC',
      content: [
        {
          id: 'tpl-expr',
          type: 'text',
          content: `<h2>Interpolação e expressões</h2>
<p>Bigodes <code>{{ }}</code> e atributos <code>v-bind</code> aceitam apenas <strong>uma expressão</strong> JavaScript (retorna valor). Declarações como <code>if</code>, <code>for</code> ou atribuições não são permitidas; lógica com vários passos vai para <code>computed</code>.</p>`,
        },
        {
          id: 'tpl-class-style',
          type: 'code',
          language: 'html',
          content: `<script setup lang="ts">
import { computed, ref } from 'vue'

const ativo = ref(true)
const erro = ref(false)
const progresso = ref(65)

const classesBotao = computed(() => [
  'btn',
  { 'is-ativo': ativo.value, 'is-erro': erro.value },
])
</script>

<template>
  <!-- Objeto e array podem ser combinados em :class e :style -->
  <button :class="classesBotao" :style="[{ width: progresso + '%' }, { opacity: erro ? 0.6 : 1 }]">
    {{ ativo ? 'Ativo' : 'Inativo' }}
  </button>
</template>`,
        },
        {
          id: 'tpl-key',
          type: 'warning',
          content: `<strong>Por que index quebra v-for:</strong> usar o índice como <code>:key</code> associa o estado do DOM (inputs, foco, seleção, transições) à posição, não ao registro. Ao inserir ou remover um item no início, o Vue reaproveita o nó errado. Use sempre um <code>id</code> estável (revise o básico na seção Diretivas).`,
        },
        {
          id: 'tpl-v-if-show',
          type: 'text',
          content: `<h2>v-if versus v-show e modificadores de evento</h2>
<p><code>v-if</code> monta e desmonta o componente (bom para áreas raras ou com custo de setup). <code>v-show</code> apenas alterna <code>display: none</code> (bom para abas e painéis que trocam toda hora).</p>`,
        },
        {
          id: 'tpl-events-code',
          type: 'code',
          language: 'html',
          content: `<template>
  <form @submit.prevent="enviar">
    <input
      @keydown.enter.prevent="adicionar"
      @keydown.esc="limpar"
      @keydown.ctrl.enter="enviar"
    />
    <!-- .stop evita propagação; .once dispara só na primeira vez -->
    <button type="button" @click.stop.once="registrarAbertura">Abrir</button>
  </form>

  <!-- .passive melhora fluidez em scroll/touch (não chama preventDefault) -->
  <div class="rolavel" @scroll.passive="medirScroll" />
</template>`,
        },
        {
          id: 'tpl-styles',
          type: 'code',
          language: 'html',
          content: `<template>
  <div :class="$style.caixa">
    <p class="texto">CSS Module isolado</p>
  </div>
</template>

<!-- Escopo automático via atributo data-v-xxx -->
<style scoped>
.card :deep(.titulo-filho) {
  font-weight: 600;
}
</style>

<!-- Classes geradas com hash único acessadas em $style -->
<style module>
.caixa {
  border: 1px solid var(--color-border);
}
</style>`,
        },
        {
          id: 'tpl-tip',
          type: 'tip',
          content: `<strong>:deep() com moderação:</strong> ele alcança elementos de componentes filhos dentro de <code>&lt;style scoped&gt;</code>, útil para estilizar HTML injetado via <code>v-html</code> ou bibliotecas externas. Para componentes seus, prefira props ou slots.`,
        },
      ],
      exercises: [
        {
          id: 'ex-tpl-1',
          title: 'Montar classes condicionais',
          description:
            'Escreva montarClasses(base, flags) retornando uma string com a classe base seguida pelas chaves truthy de flags separadas por espaço.',
          initialCode: `function montarClasses(base, flags) {
  // Retorne ex.: "btn is-ativo"
}

console.log(montarClasses('btn', { 'is-ativo': true, 'is-erro': false, 'is-foco': true }))`,
          solution: `function montarClasses(base, flags) {
  const extras = Object.keys(flags).filter((k) => Boolean(flags[k]))
  return [base, ...extras].join(' ')
}

console.log(montarClasses('btn', { 'is-ativo': true, 'is-erro': false, 'is-foco': true }))`,
          hints: [
            'Use Object.keys(flags).filter(...) para manter apenas chaves com valor truthy.',
            'Junte base e extras com .join(" ").',
          ],
          validation: {
            type: 'output',
            expected: 'btn is-ativo is-foco',
          },
        },
        {
          id: 'ex-tpl-2',
          title: 'Simular modificador .once',
          description:
            'Complete comOnce(fn) para que fn seja executada apenas na primeira chamada.',
          initialCode: `function comOnce(fn) {
  let executado = false
  return function () {
    // Execute fn apenas uma vez
  }
}

let cont = 0
const abrir = comOnce(() => { cont++ })
abrir()
abrir()
abrir()
console.log('cont:', cont)`,
          solution: `function comOnce(fn) {
  let executado = false
  return function () {
    if (executado) return
    executado = true
    fn()
  }
}

let cont = 0
const abrir = comOnce(() => { cont++ })
abrir()
abrir()
abrir()
console.log('cont:', cont)`,
          hints: ['Retorne cedo se executado for true e defina executado = true antes de chamar fn().'],
          validation: {
            type: 'output',
            expected: 'cont: 1',
          },
        },
        {
          id: 'ex-tpl-3',
          title: 'Chaves únicas em v-for',
          description:
            'Implemente temChavesUnicas(itens) verificando se todos os objetos possuem id distinto.',
          initialCode: `function temChavesUnicas(itens) {
  // Compare o tamanho de um Set de ids com itens.length
}

console.log(temChavesUnicas([{ id: 'a' }, { id: 'b' }]))`,
          solution: `function temChavesUnicas(itens) {
  return new Set(itens.map((item) => item.id)).size === itens.length
}

console.log(temChavesUnicas([{ id: 'a' }, { id: 'b' }]))`,
          hints: ['Use new Set(itens.map((item) => item.id)).size.'],
          validation: {
            type: 'function',
            expected: true,
            testCases: [
              { input: [[{ id: 'a' }, { id: 'b' }]], expected: true, description: 'IDs únicos' },
              { input: [[{ id: 'a' }, { id: 'a' }]], expected: false, description: 'ID duplicado' },
            ],
          },
        },
      ],
      project: {
        id: 'lista-filtravel-teclado',
        title: 'Lista Filtrável com Estado e Teclado',
        description:
          'Lista com filtro por texto, classes dinâmicas de estado, estilos scoped e atalhos .enter/.esc',
        objectives: [
          'v-for com :key por id estável (sem índice)',
          ':class em objeto/array marcando item ativo e concluído',
          'Atalho Enter para adicionar item e Esc para limpar a busca',
          'Estilos em <style scoped> e uma classe de destaque em <style module>',
        ],
        starterCode: `<script setup lang="ts">
import { computed, ref } from 'vue'

interface Tarefa {
  id: number
  texto: string
  feita: boolean
}

const busca = ref('')
const nova = ref('')
const tarefas = ref<Tarefa[]>([
  { id: 1, texto: 'Revisar :class', feita: false },
  { id: 2, texto: 'Testar .esc na busca', feita: true },
])

const filtradas = computed(() =>
  tarefas.value.filter((t) => t.texto.toLowerCase().includes(busca.value.trim().toLowerCase()))
)
</script>`,
        hints: [
          'Use @keydown.enter.prevent="adicionar" no input de nova tarefa.',
          'Use @keydown.esc="busca = \'\'" no campo de filtro.',
        ],
        solution: `<script setup lang="ts">
import { computed, ref } from 'vue'

interface Tarefa {
  id: number
  texto: string
  feita: boolean
}

const busca = ref('')
const nova = ref('')
let proximoId = 3
const tarefas = ref<Tarefa[]>([
  { id: 1, texto: 'Revisar :class', feita: false },
  { id: 2, texto: 'Testar .esc na busca', feita: true },
])

const filtradas = computed(() => {
  const termo = busca.value.trim().toLowerCase()
  return termo
    ? tarefas.value.filter((t) => t.texto.toLowerCase().includes(termo))
    : tarefas.value
})

function adicionar() {
  const texto = nova.value.trim()
  if (!texto) return
  tarefas.value.push({ id: proximoId++, texto, feita: false })
  nova.value = ''
}
</script>

<template>
  <section class="lista-wrap">
    <input v-model="busca" placeholder="Filtrar (Esc limpa)" @keydown.esc="busca = ''" />
    <input
      v-model="nova"
      placeholder="Nova tarefa (Enter adiciona)"
      @keydown.enter.prevent="adicionar"
    />

    <ul>
      <li
        v-for="item in filtradas"
        :key="item.id"
        :class="[$style.item, { 'is-feita': item.feita }]"
        @click="item.feita = !item.feita"
      >
        {{ item.texto }}
      </li>
    </ul>
  </section>
</template>

<style scoped>
.lista-wrap {
  display: grid;
  gap: 0.75rem;
}
.is-feita {
  text-decoration: line-through;
  opacity: 0.7;
}
</style>

<style module>
.item {
  cursor: pointer;
  padding: 0.5rem;
  border-bottom: 1px solid var(--color-border);
}
</style>`,
      },
    },
    {
      id: 'formularios-v-model',
      title: 'Formulários com v-model',
      description:
        'Bind bidirecional em campos nativos, modificadores, defineModel e validação acessível sem biblioteca',
      content: [
        {
          id: 'form-intro',
          type: 'text',
          content: `<h2>Campos nativos com v-model</h2>
<p><code>v-model</code> conecta o estado reativo ao valor do campo e escuta o evento nativo correto para cada controle HTML: <code>input</code> em texto/textarea, <code>change</code> em select, checkbox e radio.</p>`,
        },
        {
          id: 'form-native-code',
          type: 'code',
          language: 'html',
          content: `<script setup lang="ts">
import { reactive } from 'vue'

interface Cadastro {
  nome: string
  bio: string
  plano: 'basico' | 'pro'
  aceite: boolean
  interesses: string[]
  periodo: 'mensal' | 'anual'
}

const form = reactive<Cadastro>({
  nome: '',
  bio: '',
  plano: 'basico',
  aceite: false,
  interesses: [],
  periodo: 'mensal',
})
</script>

<template>
  <input v-model="form.nome" type="text" />
  <textarea v-model="form.bio" />

  <select v-model="form.plano">
    <option value="basico">Básico</option>
    <option value="pro">Pro</option>
  </select>

  <!-- Checkbox único vira boolean -->
  <input v-model="form.aceite" type="checkbox" />

  <!-- Vários checkboxes com o mesmo array acumulam os values marcados -->
  <input v-model="form.interesses" type="checkbox" value="router" />
  <input v-model="form.interesses" type="checkbox" value="pinia" />

  <input v-model="form.periodo" type="radio" value="mensal" />
  <input v-model="form.periodo" type="radio" value="anual" />
</template>`,
        },
        {
          id: 'form-modifiers',
          type: 'text',
          content: `<h2>Modificadores: .trim, .number e .lazy</h2>
<ul>
  <li><code>.trim</code>: remove espaços nas pontas antes de atualizar o ref.</li>
  <li><code>.number</code>: tenta converter o valor com <code>parseFloat</code>. Em <code>type="number"</code> já faz coerção automática; se a entrada não puder ser convertida, devolve a string original.</li>
  <li><code>.lazy</code>: troca o evento de atualização de <code>input</code> para <code>change</code> (atualiza ao perder o foco ou confirmar).</li>
</ul>`,
        },
        {
          id: 'form-modifiers-code',
          type: 'example',
          language: 'html',
          content: `<template>
  <input v-model.trim="form.nome" type="text" />
  <input v-model.number="form.idade" type="number" />
  <input v-model.lazy="form.email" type="email" />
</template>`,
        },
        {
          id: 'form-definemodel',
          type: 'text',
          content: `<h2>v-model em componente customizado com defineModel</h2>
<p>A partir do Vue 3.4, <code>defineModel</code> substitui o par manual <code>defineProps({ modelValue })</code> + <code>emit('update:modelValue')</code>. A macro devolve um ref sincronizado automaticamente com o pai.</p>`,
        },
        {
          id: 'form-definemodel-code',
          type: 'code',
          language: 'html',
          content: `<!-- CampoTexto.vue -->
<script setup lang="ts">
const model = defineModel<string>({ required: true })

defineProps<{
  id: string
  label: string
  erro?: string
}>()
</script>

<template>
  <div>
    <label :for="id">{{ label }}</label>
    <input
      :id="id"
      v-model="model"
      :aria-invalid="Boolean(erro)"
      :aria-describedby="erro ? \`\${id}-erro\` : undefined"
    />
    <p v-if="erro" :id="\`\${id}-erro\`" role="alert">{{ erro }}</p>
  </div>
</template>`,
        },
        {
          id: 'form-warning',
          type: 'warning',
          content: `<strong>Atenção com validação nativa:</strong> coloque <code>novalidate</code> no <code>&lt;form&gt;</code> quando exibir mensagens próprias. Sem isso, o balão nativo do navegador interrompe o <code>@submit.prevent</code> antes da sua função rodar.`,
        },
        {
          id: 'form-validation',
          type: 'code',
          language: 'html',
          content: `<script setup lang="ts">
import { reactive, ref } from 'vue'

const form = reactive({ nome: '', email: '', aceite: false })
const erros = reactive<Partial<Record<'nome' | 'email' | 'aceite', string>>>({})
const enviado = ref(false)

function validar(): boolean {
  erros.nome = form.nome.trim().length < 2 ? 'Informe pelo menos 2 caracteres.' : undefined
  erros.email = !form.email.includes('@') ? 'Informe um e-mail válido.' : undefined
  erros.aceite = !form.aceite ? 'Confirme os termos para continuar.' : undefined
  return !erros.nome && !erros.email && !erros.aceite
}

function aoEnviar() {
  enviado.value = validar()
}
</script>

<template>
  <form novalidate @submit.prevent="aoEnviar">
    <input
      id="email"
      v-model.trim="form.email"
      type="email"
      :aria-invalid="Boolean(erros.email)"
      :aria-describedby="erros.email ? 'email-erro' : undefined"
    />
    <p v-if="erros.email" id="email-erro" role="alert">{{ erros.email }}</p>
    <button type="submit">Enviar</button>
  </form>
</template>`,
        },
        {
          id: 'form-tip',
          type: 'tip',
          content: `<strong>Modelos nomeados:</strong> passe o nome como primeiro argumento: <code>const titulo = defineModel&lt;string&gt;('titulo')</code>. No pai, use <code>v-model:titulo="post.titulo"</code>.`,
        },
      ],
      exercises: [
        {
          id: 'ex-form-1',
          title: 'Simular .trim e .number',
          description:
            'Implemente normalizarEntrada(nome, idadeTexto) removendo espaços das pontas do nome e convertendo a idade para número (ou null se vazia/inválida).',
          initialCode: `function normalizarEntrada(nome, idadeTexto) {
  // Retorne { nome, idade }
}

console.log(normalizarEntrada('  Ana  ', '28'))`,
          solution: `function normalizarEntrada(nome, idadeTexto) {
  const nomeLimpo = String(nome).trim()
  const idadeLimpa = String(idadeTexto).trim()
  const numero = idadeLimpa === '' ? NaN : Number(idadeLimpa)
  const idade = Number.isNaN(numero) ? null : numero
  return { nome: nomeLimpo, idade }
}

console.log(normalizarEntrada('  Ana  ', '28'))`,
          hints: [
            'Use String(nome).trim() para limpar o nome.',
            'Verifique se a string da idade está vazia antes de chamar Number().',
            'Retorne null quando Number.isNaN(numero) for verdadeiro.',
          ],
          validation: {
            type: 'output',
            expected: '"idade": 28',
          },
        },
        {
          id: 'ex-form-2',
          title: 'Validador de cadastro',
          description:
            'Complete validarCadastro(form) para devolver a quantidade de erros encontrados (nome com menos de 2 chars, email sem "@", aceite falso).',
          initialCode: `function validarCadastro(form) {
  const erros = {}
  // Preencha erros.nome, erros.email e erros.aceite
  return Object.keys(erros).length
}

const totalErros = validarCadastro({ nome: 'A', email: 'invalido', aceite: false })
console.log('erros:', totalErros)`,
          solution: `function validarCadastro(form) {
  const erros = {}
  if (!form.nome || form.nome.trim().length < 2) {
    erros.nome = 'Nome curto'
  }
  if (!form.email || !form.email.includes('@')) {
    erros.email = 'E-mail inválido'
  }
  if (!form.aceite) {
    erros.aceite = 'Aceite obrigatório'
  }
  return Object.keys(erros).length
}

const totalErros = validarCadastro({ nome: 'A', email: 'invalido', aceite: false })
console.log('erros:', totalErros)`,
          hints: [
            'Só adicione a chave em erros quando a regra falhar.',
            'Use Object.keys(erros).length para contar os campos inválidos.',
          ],
          validation: {
            type: 'function',
            expected: 3,
            testCases: [
              {
                input: [{ nome: 'A', email: 'invalido', aceite: false }],
                expected: 3,
                description: 'Todos os campos inválidos',
              },
              {
                input: [{ nome: 'Ana', email: 'ana@exemplo.com', aceite: true }],
                expected: 0,
                description: 'Formulário válido',
              },
              {
                input: [{ nome: 'Ana', email: 'sem-arroba', aceite: true }],
                expected: 1,
                description: 'Apenas e-mail inválido',
              },
            ],
          },
        },
        {
          id: 'ex-form-3',
          title: 'Atributos de acessibilidade por campo',
          description:
            'Escreva describedBy(campoId, erro) retornando "<campoId>-erro" quando houver erro ou "" quando estiver válido.',
          initialCode: `function describedBy(campoId, erro) {
  // Retorne o id do elemento de erro ou string vazia
}

console.log(describedBy('email', 'Obrigatório'))`,
          solution: `function describedBy(campoId, erro) {
  return erro ? campoId + '-erro' : ''
}

console.log(describedBy('email', 'Obrigatório'))`,
          hints: [
            'Retorne uma string vazia quando erro for falsy.',
            'Concatene "-erro" ao campoId quando houver mensagem.',
          ],
          validation: {
            type: 'function',
            expected: 'email-erro',
            testCases: [
              { input: ['email', 'Obrigatório'], expected: 'email-erro', description: 'Com erro' },
              { input: ['email', ''], expected: '', description: 'Sem erro' },
            ],
          },
        },
      ],
      project: {
        id: 'cadastro-validado',
        title: 'Cadastro com Validação e Resumo',
        description:
          'Formulário de cadastro usando v-model, modificadores, componente com defineModel e resumo ao enviar',
        objectives: [
          'Campos nome (.trim), e-mail (.lazy), idade (.number), plano (select) e aceite (checkbox)',
          'Componente reutilizável CampoTexto usando defineModel<string>',
          'Validação sem biblioteca com erro por campo, novalidate, aria-invalid e aria-describedby',
          'Resumo somente leitura exibido após envio válido com botão para editar novamente',
        ],
        starterCode: `<script setup lang="ts">
import { reactive, ref } from 'vue'

const form = reactive({
  nome: '',
  email: '',
  idade: null as number | null,
  plano: 'basico' as 'basico' | 'pro',
  aceite: false,
})

const erros = reactive<Record<string, string | undefined>>({})
const enviado = ref(false)

function enviar() {
  // Valide os campos e atualize enviado.value
}
</script>

<template>
  <form novalidate @submit.prevent="enviar">
    <!-- Implemente os campos e as mensagens de erro -->
  </form>
</template>`,
        hints: [
          'Use :aria-describedby="erros.email ? \'email-erro\' : undefined" para ligar o campo ao erro.',
          'Exiba o resumo com v-if="enviado" e limpe enviado ao clicar em Editar.',
        ],
        solution: `<script setup lang="ts">
import { reactive, ref } from 'vue'

const form = reactive({
  nome: '',
  email: '',
  idade: null as number | null,
  plano: 'basico' as 'basico' | 'pro',
  aceite: false,
})

const erros = reactive<Record<string, string | undefined>>({})
const enviado = ref(false)

function enviar() {
  erros.nome = form.nome.length < 2 ? 'Informe pelo menos 2 caracteres.' : undefined
  erros.email = !form.email.includes('@') ? 'Informe um e-mail válido.' : undefined
  erros.idade =
    form.idade === null || Number.isNaN(form.idade) || form.idade < 18
      ? 'Idade mínima: 18 anos.'
      : undefined
  erros.aceite = !form.aceite ? 'Confirme os termos.' : undefined

  enviado.value = Object.values(erros).every((msg) => !msg)
}
</script>

<template>
  <section v-if="enviado">
    <h2>Resumo do cadastro</h2>
    <p>Nome: {{ form.nome }}</p>
    <p>E-mail: {{ form.email }}</p>
    <p>Idade: {{ form.idade }}</p>
    <p>Plano: {{ form.plano }}</p>
    <button type="button" @click="enviado = false">Editar</button>
  </section>

  <form v-else novalidate @submit.prevent="enviar">
    <div>
      <label for="nome">Nome</label>
      <input
        id="nome"
        v-model.trim="form.nome"
        :aria-invalid="Boolean(erros.nome)"
        :aria-describedby="erros.nome ? 'nome-erro' : undefined"
      />
      <p v-if="erros.nome" id="nome-erro" role="alert">{{ erros.nome }}</p>
    </div>

    <div>
      <label for="email">E-mail</label>
      <input
        id="email"
        v-model.trim.lazy="form.email"
        type="email"
        :aria-invalid="Boolean(erros.email)"
        :aria-describedby="erros.email ? 'email-erro' : undefined"
      />
      <p v-if="erros.email" id="email-erro" role="alert">{{ erros.email }}</p>
    </div>

    <div>
      <label for="idade">Idade</label>
      <input
        id="idade"
        v-model.number="form.idade"
        type="number"
        :aria-invalid="Boolean(erros.idade)"
        :aria-describedby="erros.idade ? 'idade-erro' : undefined"
      />
      <p v-if="erros.idade" id="idade-erro" role="alert">{{ erros.idade }}</p>
    </div>

    <div>
      <label for="plano">Plano</label>
      <select id="plano" v-model="form.plano">
        <option value="basico">Básico</option>
        <option value="pro">Pro</option>
      </select>
    </div>

    <div>
      <label>
        <input
          v-model="form.aceite"
          type="checkbox"
          :aria-invalid="Boolean(erros.aceite)"
          :aria-describedby="erros.aceite ? 'aceite-erro' : undefined"
        />
        Aceito os termos
      </label>
      <p v-if="erros.aceite" id="aceite-erro" role="alert">{{ erros.aceite }}</p>
    </div>

    <button type="submit">Enviar cadastro</button>
  </form>
</template>`,
      },
    },
    {
      id: 'slots-refs-provide',
      title: 'Slots, template refs e provide/inject',
      description:
        'Composição com slots tipados, acesso ao DOM com refs e injeção de dependência com InjectionKey',
      content: [
        {
          id: 'slots-intro',
          type: 'text',
          content: `<h2>Slots: padrão, nomeado, fallback e scoped</h2>
<p>Slots permitem que o componente pai passe markup para áreas definidas pelo filho. O conteúdo dentro de <code>&lt;slot&gt;</code> atua como fallback quando o pai não envia nada.</p>`,
        },
        {
          id: 'slots-code',
          type: 'code',
          language: 'html',
          content: `<!-- ListaCard.vue -->
<script setup lang="ts" generic="T extends { id: string | number }">
defineProps<{
  titulo: string
  itens: T[]
}>()

defineSlots<{
  header?: () => unknown
  item?: (props: { item: T; index: number }) => unknown
  default?: () => unknown
  footer?: () => unknown
}>()
</script>

<template>
  <section class="card">
    <header>
      <slot name="header">
        <h3>{{ titulo }}</h3>
      </slot>
    </header>

    <slot>
      <ul>
        <li v-for="(item, index) in itens" :key="item.id">
          <slot name="item" :item="item" :index="index">
            {{ item }}
          </slot>
        </li>
      </ul>
    </slot>

    <footer>
      <slot name="footer" />
    </footer>
  </section>
</template>`,
        },
        {
          id: 'slots-usage',
          type: 'example',
          language: 'html',
          content: `<template>
  <ListaCard titulo="Seções" :itens="secoes">
    <template #item="{ item, index }">
      <span>{{ index + 1 }}. {{ item.nome }}</span>
    </template>
    <template #footer>
      <small>{{ secoes.length }} itens</small>
    </template>
  </ListaCard>
</template>`,
        },
        {
          id: 'refs-intro',
          type: 'text',
          content: `<h2>Template refs tipados</h2>
<p>Para focar um input ou medir dimensões reais na DOM, use <code>useTemplateRef</code> (Vue 3.5+) ou <code>ref&lt;HTMLElement | null&gt;(null)</code>. O elemento só existe após <code>onMounted</code>.</p>`,
        },
        {
          id: 'refs-code',
          type: 'code',
          language: 'html',
          content: `<script setup lang="ts">
import { onMounted, ref, useTemplateRef } from 'vue'

const campo = useTemplateRef<HTMLInputElement>('campo')
const caixa = ref<HTMLElement | null>(null)
const largura = ref(0)

onMounted(() => {
  campo.value?.focus()
  if (caixa.value) {
    largura.value = Math.round(caixa.value.getBoundingClientRect().width)
  }
})
</script>

<template>
  <div ref="caixa">
    <input ref="campo" type="text" placeholder="Focado ao montar" />
    <p>Largura medida: {{ largura }}px</p>
  </div>
</template>`,
        },
        {
          id: 'provide-intro',
          type: 'text',
          content: `<h2>provide/inject com InjectionKey</h2>
<p>Quando um dado precisa atravessar vários níveis de componentes intermediários que não usam esse valor, <code>provide</code>/<code>inject</code> evita prop drilling. Use <code>InjectionKey&lt;T&gt;</code> para manter tipagem ponta a ponta.</p>`,
        },
        {
          id: 'provide-code',
          type: 'code',
          language: 'ts',
          content: `// temaKey.ts
import type { InjectionKey, Ref } from 'vue'

export interface TemaContexto {
  tema: Ref<'claro' | 'escuro'>
  alternar: () => void
}

export const temaKey: InjectionKey<TemaContexto> = Symbol('tema')

// Pai.vue
import { provide, ref } from 'vue'
import { temaKey } from './temaKey'

const tema = ref<'claro' | 'escuro'>('escuro')
provide(temaKey, {
  tema,
  alternar: () => {
    tema.value = tema.value === 'escuro' ? 'claro' : 'escuro'
  },
})

// Neto.vue
import { inject } from 'vue'
import { temaKey } from './temaKey'

const contexto = inject(temaKey)
if (!contexto) {
  throw new Error('Neto deve ser usado dentro de um provedor de tema')
}`,
        },
        {
          id: 'provide-tip',
          type: 'tip',
          content: `<strong>Quando preferir props:</strong> se o dado só desce um ou dois níveis, props + emit deixam o fluxo explícito na assinatura do componente e facilitam reutilização e teste.`,
        },
        {
          id: 'refs-warning',
          type: 'warning',
          content: `<strong>Cuidado com refs em v-if:</strong> se o elemento alvo está dentro de um bloco <code>v-if</code> inicialmente falso, <code>campo.value</code> será <code>null</code> no <code>onMounted</code>. Sempre use optional chaining (<code>?.</code>).`,
        },
      ],
      exercises: [
        {
          id: 'ex-slot-1',
          title: 'Fallback de slot',
          description:
            'Implemente renderSlot(conteudoPai, fallback) retornando o conteúdo do pai quando não estiver vazio (após trim) ou o fallback.',
          initialCode: `function renderSlot(conteudoPai, fallback) {
  // Retorne conteudoPai ou fallback
}

console.log(renderSlot('', 'Sem conteúdo'))`,
          solution: `function renderSlot(conteudoPai, fallback) {
  return conteudoPai && conteudoPai.trim() !== '' ? conteudoPai : fallback
}

console.log(renderSlot('', 'Sem conteúdo'))`,
          hints: [
            'Verifique se conteudoPai existe e tem texto após trim().',
            'Retorne fallback quando estiver vazio.',
          ],
          validation: {
            type: 'function',
            expected: 'Sem conteúdo',
            testCases: [
              { input: ['', 'Sem conteúdo'], expected: 'Sem conteúdo', description: 'Usa fallback' },
              { input: ['   ', 'Padrão'], expected: 'Padrão', description: 'Espaços usam fallback' },
              { input: ['Título custom', 'Padrão'], expected: 'Título custom', description: 'Usa conteúdo do pai' },
            ],
          },
        },
        {
          id: 'ex-slot-2',
          title: 'Scoped slot como função',
          description:
            'Escreva renderLista(itens, renderItem) aplicando renderItem(item, index) em cada item e juntando o resultado com " | ".',
          initialCode: `function renderLista(itens, renderItem) {
  // Aplique renderItem em cada elemento e junte com ' | '
}

console.log(renderLista(['Router', 'Pinia'], (item, i) => (i + 1) + ': ' + item))`,
          solution: `function renderLista(itens, renderItem) {
  return itens.map((item, index) => renderItem(item, index)).join(' | ')
}

console.log(renderLista(['Router', 'Pinia'], (item, i) => (i + 1) + ': ' + item))`,
          hints: [
            'Use itens.map((item, index) => renderItem(item, index)).',
            'Finalize com .join(" | ").',
          ],
          validation: {
            type: 'output',
            expected: '1: Router | 2: Pinia',
          },
        },
        {
          id: 'ex-slot-3',
          title: 'Resolução de inject com fallback',
          description:
            'Complete resolverInject(provedores, chave, padrao) devolvendo o valor da chave se existir no objeto provedores, ou padrao.',
          initialCode: `function resolverInject(provedores, chave, padrao) {
  // Verifique se chave pertence a provedores
}

console.log(resolverInject({ tema: 'claro' }, 'tema', 'escuro'))`,
          solution: `function resolverInject(provedores, chave, padrao) {
  return Object.prototype.hasOwnProperty.call(provedores, chave)
    ? provedores[chave]
    : padrao
}

console.log(resolverInject({ tema: 'claro' }, 'tema', 'escuro'))`,
          hints: [
            'Prefira Object.prototype.hasOwnProperty.call para lidar com valores falsy como false ou 0.',
          ],
          validation: {
            type: 'function',
            expected: 'claro',
            testCases: [
              { input: [{ tema: 'claro' }, 'tema', 'escuro'], expected: 'claro', description: 'Encontra valor' },
              { input: [{}, 'tema', 'escuro'], expected: 'escuro', description: 'Usa fallback' },
              { input: [{ ativo: false }, 'ativo', true], expected: false, description: 'Respeita boolean false' },
            ],
          },
        },
      ],
      project: {
        id: 'card-slots-tema',
        title: 'Card com Slots e Tema via provide/inject',
        description:
          'Componente Card com slots nomeados/scoped e alternância de tema compartilhada via InjectionKey',
        objectives: [
          'Slots nomeados #header, #footer e slot padrão com conteúdo fallback',
          'Scoped slot #acao expondo { tema, alternar } para o componente pai',
          'InjectionKey<TemaContexto> com provide no pai e inject tipado no Card',
          'Template ref tipado com foco opcional no botão principal do Card',
        ],
        starterCode: `// temaKey.ts
import type { InjectionKey, Ref } from 'vue'

export interface TemaContexto {
  tema: Ref<'claro' | 'escuro'>
  alternar: () => void
}

export const temaKey: InjectionKey<TemaContexto> = Symbol('tema')`,
        hints: [
          'Forneça o tema no ancestral comum usando provide(temaKey, { tema, alternar }).',
          'No Card, use defineSlots para tipar os slots nomeados e scoped.',
        ],
        solution: `<!-- Card.vue -->
<script setup lang="ts">
import { inject, useTemplateRef } from 'vue'
import { temaKey } from './temaKey'

const ctx = inject(temaKey)
if (!ctx) {
  throw new Error('Card precisa de um provedor de tema')
}

const botao = useTemplateRef<HTMLButtonElement>('botao')
defineExpose({ focar: () => botao.value?.focus() })
</script>

<template>
  <article :data-tema="ctx.tema.value">
    <header>
      <slot name="header">Título padrão</slot>
    </header>
    <div>
      <slot>Sem conteúdo.</slot>
    </div>
    <footer>
      <slot name="acao" :tema="ctx.tema.value" :alternar="ctx.alternar">
        <button ref="botao" type="button" @click="ctx.alternar">
          Tema: {{ ctx.tema.value }}
        </button>
      </slot>
    </footer>
  </article>
</template>`,
      },
    },
    {
      id: 'componentes-avancados',
      title: 'Componentes avançados',
      description:
        'Fallthrough attrs, defineAsyncComponent, Teleport, KeepAlive, Transition, Suspense e função h()',
      content: [
        {
          id: 'adv-attrs',
          type: 'text',
          content: `<h2>Fallthrough attrs, inheritAttrs e useAttrs</h2>
<p>Atributos não declarados em <code>defineProps</code> (como <code>class</code>, <code>id</code> ou <code>aria-label</code>) caem automaticamente no elemento raiz único. Quando o componente tem mais de um nó raiz ou o destino é um elemento interno, desative com <code>defineOptions({ inheritAttrs: false })</code> e aplique com <code>v-bind="$attrs"</code> ou <code>useAttrs()</code>.</p>`,
        },
        {
          id: 'adv-attrs-code',
          type: 'code',
          language: 'html',
          content: `<script setup lang="ts">
import { useAttrs } from 'vue'

defineOptions({ inheritAttrs: false })
const attrs = useAttrs()
</script>

<template>
  <div class="campo-wrap">
    <input v-bind="attrs" type="text" />
  </div>
</template>`,
        },
        {
          id: 'adv-async-teleport',
          type: 'code',
          language: 'ts',
          content: `import { defineAsyncComponent } from 'vue'

// Carrega o chunk apenas quando o componente for renderizado
const GraficoPesado = defineAsyncComponent({
  loader: () => import('./GraficoPesado.vue'),
  delay: 200,
  timeout: 10000,
})`,
        },
        {
          id: 'adv-builtin',
          type: 'text',
          content: `<h2>Teleport, KeepAlive, Transition e Suspense</h2>
<ul>
  <li><code>&lt;Teleport to="body"&gt;</code>: move o DOM de modais e tooltips para fora de ancestrais com <code>overflow: hidden</code> ou <code>z-index</code> conflitante, mantendo o estado lógico no componente pai.</li>
  <li><code>&lt;KeepAlive :include="['AbaPerfil']" :exclude="['AbaLogs']" :max="3"&gt;</code>: preserva estado de componentes trocados com <code>&lt;component :is="..." /&gt;</code> e dispara <code>onActivated</code>/<code>onDeactivated</code>.</li>
  <li><code>&lt;Transition name="fade"&gt;</code> e <code>&lt;TransitionGroup tag="ul"&gt;</code>: aplicam classes <code>-enter-from</code>, <code>-enter-active</code>, <code>-leave-to</code> automaticamente em inserção/remoção.</li>
  <li><code>&lt;Suspense&gt;</code>: exibe <code>#fallback</code> enquanto componentes com <code>async setup()</code> ou assíncronos no <code>#default</code> ainda estão pendentes (recurso experimental do Vue 3).</li>
</ul>`,
        },
        {
          id: 'adv-h',
          type: 'example',
          language: 'ts',
          content: `import { defineComponent, h } from 'vue'

// h() só entra quando o template não dá conta (ex.: tag dinâmica arbitrária)
export const Titulo = defineComponent({
  props: { nivel: { type: Number, required: true } },
  setup(props, { slots }) {
    return () => h(\`h\${props.nivel}\`, { class: 'titulo' }, slots.default?.())
  },
})`,
        },
        {
          id: 'adv-tip',
          type: 'tip',
          content: `<strong>Respeite movimento reduzido:</strong> ao usar <code>Transition</code>/<code>TransitionGroup</code>, mantenha durações curtas e garanta que <code>@media (prefers-reduced-motion: reduce)</code> desative deslocamentos.`,
        },
      ],
      exercises: [
        {
          id: 'ex-adv-1',
          title: 'Filtrar fallthrough attrs',
          description:
            'Implemente filtrarAttrs(attrs, declaradas) retornando apenas as chaves de attrs que não estão no array declaradas.',
          initialCode: `function filtrarAttrs(attrs, declaradas) {
  // Retorne novo objeto sem as props já declaradas
}

console.log(JSON.stringify(filtrarAttrs({ id: 'campo', label: 'Nome', 'aria-label': 'Busca' }, ['label'])))`,
          solution: `function filtrarAttrs(attrs, declaradas) {
  const resultado = {}
  for (const chave of Object.keys(attrs)) {
    if (!declaradas.includes(chave)) {
      resultado[chave] = attrs[chave]
    }
  }
  return resultado
}

console.log(JSON.stringify(filtrarAttrs({ id: 'campo', label: 'Nome', 'aria-label': 'Busca' }, ['label'])))`,
          hints: ['Percorra Object.keys(attrs) e copie quando !declaradas.includes(chave).'],
          validation: {
            type: 'output',
            expected: '{"id":"campo","aria-label":"Busca"}',
          },
        },
        {
          id: 'ex-adv-2',
          title: 'Cache simples de KeepAlive com max',
          description:
            'Complete atualizarCache(cache, nome, max) adicionando nome ao final (movendo se já existir) e descartando o mais antigo se passar de max.',
          initialCode: `function atualizarCache(cache, nome, max) {
  // Retorne novo array com tamanho <= max
}

console.log(atualizarCache(['A', 'B'], 'C', 2).join(','))`,
          solution: `function atualizarCache(cache, nome, max) {
  const semAtual = cache.filter((item) => item !== nome)
  semAtual.push(nome)
  return semAtual.slice(-max)
}

console.log(atualizarCache(['A', 'B'], 'C', 2).join(','))`,
          hints: ['Remova nome com filter, faça push no final e use slice(-max).'],
          validation: {
            type: 'output',
            expected: 'B,C',
          },
        },
        {
          id: 'ex-adv-3',
          title: 'Nó virtual simplificado de h()',
          description:
            'Escreva criarVNode(tag, props, texto) retornando { tag, props, children: texto } com props padrão {} quando omitido.',
          initialCode: `function criarVNode(tag, props, texto) {
  // Retorne o objeto do nó virtual
}

console.log(JSON.stringify(criarVNode('h2', null, 'Título')))`,
          solution: `function criarVNode(tag, props, texto) {
  return { tag, props: props || {}, children: texto }
}

console.log(JSON.stringify(criarVNode('h2', null, 'Título')))`,
          hints: ['Use props || {} para garantir um objeto mesmo se props for null/undefined.'],
          validation: {
            type: 'output',
            expected: '{"tag":"h2","props":{},"children":"Título"}',
          },
        },
      ],
      project: {
        id: 'modal-teleport-keepalive',
        title: 'Modal com Teleport, Abas KeepAlive e Lista Animada',
        description:
          'Combine Teleport, KeepAlive e TransitionGroup em um único painel interativo',
        objectives: [
          'Modal renderizado com <Teleport to="body"> e fechamento por Esc',
          'Abas usando <component :is="..."> envolvidas por <KeepAlive :max="2">',
          'Lista com adicionar/remover animada por <TransitionGroup name="lista" tag="ul">',
          'Um componente de título dinâmico com render function h()',
        ],
        starterCode: `<script setup lang="ts">
import { ref } from 'vue'

const modalAberto = ref(false)
const abaAtual = ref<'resumo' | 'filtro'>('resumo')
const itens = ref([{ id: 1, nome: 'Item 1' }])
</script>`,
        hints: [
          'Use :key="item.id" dentro de <TransitionGroup tag="ul">.',
          'Adicione name="modal" no <Transition> envolvendo o conteúdo do modal dentro do Teleport.',
        ],
        solution: `<script setup lang="ts">
import { ref } from 'vue'

const modalAberto = ref(false)
const itens = ref([
  { id: 1, nome: 'Reatividade' },
  { id: 2, nome: 'Slots' },
])
let seq = 3

function adicionar() {
  itens.value.push({ id: seq, nome: \`Item \${seq}\` })
  seq++
}

function remover(id: number) {
  itens.value = itens.value.filter((i) => i.id !== id)
}
</script>

<template>
  <button type="button" @click="modalAberto = true">Abrir modal</button>
  <button type="button" @click="adicionar">Adicionar</button>

  <TransitionGroup name="lista" tag="ul">
    <li v-for="item in itens" :key="item.id">
      {{ item.nome }}
      <button type="button" @click="remover(item.id)">Remover</button>
    </li>
  </TransitionGroup>

  <Teleport to="body">
    <Transition name="fade">
      <div v-if="modalAberto" class="overlay" @click.self="modalAberto = false">
        <div class="dialog" role="dialog" aria-modal="true">
          <p>Renderizado fora do fluxo principal.</p>
          <button type="button" @click="modalAberto = false">Fechar</button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active,
.lista-enter-active,
.lista-leave-active {
  transition: opacity 0.18s ease;
}
.fade-enter-from,
.fade-leave-to,
.lista-enter-from,
.lista-leave-to {
  opacity: 0;
}
</style>`,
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
      {
        id: 'q11',
        question: 'O que defineModel<string>() faz em um componente Vue 3.4+?',
        options: [
          'Cria uma store global',
          'Declara a prop e o evento update:modelValue e devolve um ref sincronizado',
          'Valida automaticamente campos HTML',
          'Substitui v-bind em listas',
        ],
        correctAnswer: 1,
        explanation:
          'defineModel encapsula a prop e o emit do v-model em um único ref bidirecional.',
      },
      {
        id: 'q12',
        question: 'Qual o efeito do modificador .lazy no v-model de um input de texto?',
        options: [
          'Carrega o componente sob demanda',
          'Atualiza o estado no evento change em vez de input',
          'Remove espaços das extremidades',
          'Converte o texto em número',
        ],
        correctAnswer: 1,
        explanation:
          'Com .lazy, o v-model só sincroniza quando ocorre o evento change (ao confirmar ou perder foco).',
      },
      {
        id: 'q13',
        question: 'Para que serve um scoped slot?',
        options: [
          'Isolar CSS do componente pai',
          'Permitir que o filho exponha dados ao template de slot passado pelo pai',
          'Restringir o uso de props apenas a tipos primitivos',
          'Evitar re-renderização de listas',
        ],
        correctAnswer: 1,
        explanation:
          'Scoped slots passam atributos do filho para o slot renderizado pelo pai via v-slot ou #nome="{ dado }".',
      },
      {
        id: 'q14',
        question: 'Por que usar InjectionKey<T> com provide/inject em TypeScript?',
        options: [
          'Para persistir dados no localStorage',
          'Para garantir que o valor injetado tenha o mesmo tipo do valor fornecido',
          'Para substituir o Vue Router',
          'Para tornar o componente assíncrono',
        ],
        correctAnswer: 1,
        explanation:
          'InjectionKey<T> cria um Symbol tipado que sincroniza o tipo entre provide() e inject().',
      },
      {
        id: 'q15',
        question: 'Por que usar :key com índice do array em v-for pode quebrar listas editáveis?',
        options: [
          'Porque o Vue não aceita números em :key',
          'Porque o estado do DOM fica ligado à posição em vez do item',
          'Porque impede o uso de v-if na mesma tela',
          'Porque desativa o CSS scoped',
        ],
        correctAnswer: 1,
        explanation:
          'Ao reordenar ou remover itens do topo, o Vue reaproveita nós pelo índice e mistura estado interno de inputs ou animações.',
      },
      {
        id: 'q16',
        question: 'Qual modificador de evento informa ao navegador que preventDefault() não será chamado?',
        options: ['.stop', '.once', '.passive', '.self'],
        correctAnswer: 2,
        explanation:
          '.passive permite otimizar eventos de rolagem e toque porque o navegador não precisa esperar o handler terminar.',
      },
      {
        id: 'q17',
        question: 'Qual recurso renderiza um modal diretamente dentro de <body> mantendo o estado no componente pai?',
        options: ['KeepAlive', 'Teleport', 'Suspense', 'TransitionGroup'],
        correctAnswer: 1,
        explanation:
          'Teleport move apenas a saída no DOM para o seletor de destino sem quebrar props, eventos ou provide/inject.',
      },
      {
        id: 'q18',
        question: 'O que acontece quando usamos defineOptions({ inheritAttrs: false }) em um componente?',
        options: [
          'As props declaradas param de funcionar',
          'O Vue deixa de aplicar automaticamente atributos extras no nó raiz',
          'O componente é carregado de forma assíncrona',
          'O CSS scoped vira global',
        ],
        correctAnswer: 1,
        explanation:
          'Com inheritAttrs: false, você controla manualmente onde aplicar $attrs usando v-bind="$attrs" ou useAttrs().',
      },
      {
        id: 'q19',
        question: 'Qual utilitário do Vue garante que o DOM já refletiu o lote de alterações reativas?',
        options: ['markRaw()', 'toRef()', 'nextTick()', 'shallowRef()'],
        correctAnswer: 2,
        explanation:
          'nextTick() resolve após o flush das atualizações pendentes de DOM na microtask atual.',
      },
      {
        id: 'q20',
        question: 'Para que serve markRaw(instancia)?',
        options: [
          'Converter um ref em computed',
          'Impedir que o Vue envolva um objeto externo em Proxy reativo',
          'Expor uma variável como global no app',
          'Executar um watcher apenas uma vez',
        ],
        correctAnswer: 1,
        explanation:
          'markRaw evita overhead e quebras em instâncias de bibliotecas externas (ex.: mapas, editores ou gráficos).',
      },
    ],
  },
}
