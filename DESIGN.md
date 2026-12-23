# Vue na Prática — direção de design

Plataforma pessoal de estudos de Vue 3, em português, para aprender na
prática: lição curta, exercício no editor, projeto por seção, progresso salvo
no navegador. Sem conta, sem servidor.

## Identidade

- Neutros compartilhados com a família de sites de estudo; acento verde Vue
  (#42b883 no escuro, verde mais fechado no claro) só para ação, estado ativo,
  progresso e foco. Nada de gradiente roxo.
- Sem emoji como ícone. Ícones em SVG de traço, um conjunto só.
- Tipografia: uma família sans para interface e leitura, uma mono para código.
  Título com peso e tamanho reais, corpo legível, secundário com contraste AA.

## Estrutura

- Rail à esquerda absorvendo o cabeçalho: marca, busca, módulos com progresso,
  tema e configurações no rodapé do rail. Sem topbar redundante.
- Home é painel de estudo, não landing: continuar de onde parou primeiro,
  progresso real por módulo, depois a lista de módulos. Sem hero decorativo,
  sem estatística inflada, sem card de benefício genérico.
- Módulo: lista de seções com estado (concluída, atual, próxima), exercícios e
  projeto por seção com números reais.
- Lição: coluna de leitura confortável, abas Conteúdo / Exercícios / Projeto,
  editor em destaque na aba de exercícios, anterior/próxima no rodapé.
- Troca de rota sempre volta ao topo.

## Temas

- Escuro e claro desenhados, não invertidos. Toggle persistido, nunca
  automático por preferência do sistema sem o usuário pedir.
- Contraste AA nos dois temas, inclusive texto secundário, pills e percentuais.

## Conteúdo e texto

- Texto de interface em português natural, sem promessa vaga e sem clichê
  motivacional. Números sempre reais e derivados do conteúdo.
- Lição muda só com aprovação; interface pode ser reescrita.
- Grade exclusivamente Vue, para quem já tem base sólida em HTML, CSS,
  JavaScript e TypeScript. JavaScript e TypeScript não são módulos
  deste projeto: a base vem dos sites irmãos de HTML, CSS e JS, apontados
  numa página curta de pré-requisito que diz isso com todas as letras. O centro é Vue: reatividade, componentes,
  diretivas, formulários, Router, Pinia, testes. Nuxt só depois da base
  sólida, como módulo opcional.

## Acessibilidade

- Foco visível, navegação por teclado nas abas e no rail, skip link,
  aria-labels em português, movimento reduzido respeitado.
- Validar em 360, 390, 768 e 1280, nos dois temas, sem overflow horizontal.
