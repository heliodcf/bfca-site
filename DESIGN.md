---
version: 1
name: bfca-design
description: "Site institucional de escola crista Pre-K-12, photography-first: fotos reais
de alunos carregam a pagina, nao ilustracao ou icone. Tinta principal e laranja queimado
(orange) usado so em CTA e destaques pontuais; navy profundo carrega as secoes de contraste
e o texto. Fundo claro e um creme quente, nunca branco puro — mantem o calor editorial do
site atual. Tipografia de display e serif elegante (Fraunces) para titulos grandes, corpo em
sans humanista (Work Sans, nao Inter). Movimento e parte da identidade: hero com reveal
escalonado, scroll reveals nas secoes, parallax leve na foto do hero — sem exagerar a ponto
de parecer um template SaaS."

colors:
  primary: "#E2601F"        # laranja queimado — CTA, foco, destaque pontual
  on-primary: "#FFFFFF"
  primary-hover: "#C94F16"
  ink: "#16213A"             # navy profundo — texto principal e titulos
  ink-muted: "#4B5568"
  ink-subtle: "#8891A3"
  canvas: "#FBF9F5"          # creme quente — fundo padrao
  surface-1: "#FFFFFF"       # cards sobre o creme
  surface-2: "#F1EEE7"       # elementos elevados dentro de cards
  hairline: "#E4E0D6"
  navy: "#16213A"            # secao de contraste (mission, footer escuro)
  navy-deep: "#0F1830"       # secao mais escura (quote/testimonial)
  semantic-success: "#2F8F5B"
  semantic-warning: "#D9A441"
  semantic-danger: "#C4432D"

typography:
  display-xl: { fontFamily: "Fraunces", fontSize: "4.5rem", fontWeight: 600, lineHeight: 1.05, letterSpacing: "-0.02em" }
  display-lg: { fontFamily: "Fraunces", fontSize: "3rem", fontWeight: 600, lineHeight: 1.1, letterSpacing: "-0.01em" }
  headline:   { fontFamily: "Fraunces", fontSize: "2rem", fontWeight: 500, lineHeight: 1.2, letterSpacing: "0" }
  card-title: { fontFamily: "Fraunces", fontSize: "1.375rem", fontWeight: 500, lineHeight: 1.3, letterSpacing: "0" }
  accent-quote: { fontFamily: "Fraunces", fontSize: "1.75rem", fontWeight: 500, lineHeight: 1.4, letterSpacing: "0", fontStyle: "italic" }
  body:       { fontFamily: "Work Sans", fontSize: "1rem", fontWeight: 400, lineHeight: 1.65, letterSpacing: "0" }
  body-sm:    { fontFamily: "Work Sans", fontSize: "0.875rem", fontWeight: 400, lineHeight: 1.6, letterSpacing: "0" }
  caption:    { fontFamily: "Work Sans", fontSize: "0.6875rem", fontWeight: 600, lineHeight: 1.4, letterSpacing: "0.18em" }
  button:     { fontFamily: "Work Sans", fontSize: "0.875rem", fontWeight: 500, lineHeight: 1, letterSpacing: "0" }
  mono:       { fontFamily: "JetBrains Mono", fontSize: "0.75rem", fontWeight: 500, lineHeight: 1.4, letterSpacing: "0.02em" }

rounded:
  none: 0px
  sm: 8px
  md: 16px
  lg: 24px
  pill: 999px

spacing:
  # escala em px — nao usar valor fora daqui
  0: 0
  1: 4
  2: 8
  3: 12
  4: 16
  5: 20
  6: 24
  8: 32
  10: 40
  12: 48
  16: 64
  20: 80
  24: 96
  32: 128

components:
  button-primary:   { background: "primary", color: "on-primary", border: "none", radius: "pill", padding: "14px 28px", shadow: "none" }
  button-secondary: { background: "navy", color: "#FFFFFF", border: "none", radius: "pill", padding: "14px 28px", shadow: "none" }
  button-ghost:     { background: "transparent", color: "ink", border: "1px solid hairline", radius: "pill", padding: "14px 28px", shadow: "none" }
  card:             { background: "surface-1", border: "1px solid hairline", radius: "md", padding: "24px", shadow: "none" }
  text-input:       { background: "surface-1", color: "ink", border: "1px solid hairline", radius: "sm", padding: "12px 16px" }
  text-input-focus: { border: "1px solid primary", shadow: "0 0 0 3px rgba(226,96,31,0.15)" }
  top-nav:          { background: "rgba(251,249,245,0.85) backdrop-blur", border: "1px solid hairline", height: "76px" }
  footer:           { background: "navy-deep", color: "#FFFFFF", border: "none" }
---

## Overview
BFCA e uma escola nova (fundada 2026) competindo visualmente com escolas grandes e
estabelecidas (CCA, ALCA). O site nao pode fingir escala que nao tem — em vez disso, ganha
por calor humano e qualidade de execucao. A pagina se apoia em fotografia real de alunos
(fornecida pelo cliente, tratada como asset de producao) em vez de icones/ilustracao
generica. A sensacao e "instituicao pequena e confiante", nao "startup" nem "CMS de escola
grande copiado". Movimento reforca isso: nada estatico, mas nada barulhento — um reveal bem
orquestrado vale mais que dez microinteracoes soltas.

## Colors
O laranja (`primary`) e a UNICA voltagem de marca — aparece em CTA, links ativos, o "+" e
palavras de destaque em titulos (ex: "Driven by **Purpose**"). Ele NUNCA vira cor de fundo
de secao inteira nem de card — vira ponto, nao area. `navy` e `navy-deep` carregam blocos de
contraste (missao, depoimento, rodape) com texto branco. O `canvas` creme e o padrao para
95% da pagina — nunca usar branco puro (#FFFFFF) como fundo de secao, so em cards sobre o
creme, para o card se destacar levemente da pagina.

## Typography
Fraunces em todos os titulos e killer-feature visual do site — deixa a serif respirar em
tamanhos grandes (display-xl/lg). Work Sans no corpo: mais quente e menos generico que Inter,
mesma legibilidade. `accent-quote` (Fraunces italic) e reservada para depoimentos e frases de
efeito curtas — ecoa o tratamento cursivo da peca "Preparing Kingdom Leaders" sem precisar de
uma fonte script separada. `caption` em uppercase+tracking largo marca eyebrows ("PRE-K",
"ADMISSIONS OPEN") como no site atual — mantido pois ja funciona.

## Layout
Max-width de conteudo: 1280px (`max-w-7xl`), gutters 24px mobile / 48px desktop. Ritmo
vertical entre secoes: 96-128px (`spacing.24`/`spacing.32`). Hero e assimetrico: texto+CTA a
esquerda, composicao fotografica a direita ultrapassando a borda da coluna (overlap
intencional, nao contido em card). Cards de programa academico em grid que quebra o alinhamento
perfeito — nao 4 colunas identicas, um layout com hierarquia (ex: card do Upper School maior).

## Elevation & Depth
Sem sombra decorativa. Separacao por `hairline` (borda 1px) e mudanca de superficie
(`canvas` -> `surface-1`). Excecao: nav fixo tem leve blur+transparencia ao rolar (nao sombra
dura). Fotos nunca tem sombra — ou sangram ate a borda (edge-to-edge) ou tem `radius.md/lg`
seco, sem drop-shadow.

## Shapes
Botao = `pill` (assinatura visual herdada do site atual, mantida). Card = `md` (16px). Foto
em composicao solta (hero, cutouts de aluno) = `none`, sem raio, ou mascara natural do PNG.
Foto em grid/galeria = `lg` (24px), a mais arredondada do sistema — reforca o tom acolhedor.
Input = `sm`.

## Components
- **button-primary**: laranja solido, texto branco, hover escurece 10% (`primary-hover`),
  sem scale-transform (evita layout shift) — so mudanca de cor + leve deslocamento de sombra
  de foco.
- **card**: hover eleva o `card-title` para laranja e desliza a foto interna 2-3% (scale sutil
  via `transform`, nunca `width/height`).
- **top-nav**: fixo, funde com o fundo ao topo da pagina, ganha blur+hairline ao rolar (não
  salta, transicao suave 200ms).
- **footer**: navy-deep, texto branco/70%, links em laranja no hover.

## Do's and Don'ts
- NUNCA usar branco puro (#FFFFFF) como fundo de secao — so em card sobre o creme.
- NUNCA laranja como fundo de area grande — so texto, botao, ou elemento de 1-3px (linha,
  ponto, ícone de destaque).
- NUNCA drop-shadow em foto. Separacao e por hairline/raio, nao sombra.
- NUNCA gradiente roxo-sobre-branco ou qualquer paleta "AI slop" generica — a marca e
  navy+laranja+creme, ponto.
- NUNCA animar `width`/`height`/`top`/`left` — so `transform`/`opacity` (performance +
  evita jank).
- Fotos de aluno (`/public/images/students/`) sao geradas por IA (ChatGPT) como asset
  provisorio de producao — tratar como fotografia real na composicao (crop, grid, hero), mas
  o cliente sabe e deve ser informado que substituir por fotos reais do campus é prioridade
  de conteudo assim que disponivel.

## Responsive Behavior
Breakpoints Tailwind padrao (sm 640 / md 768 / lg 1024 / xl 1280). Abaixo de `md`: hero vira
coluna unica (texto sobre, foto abaixo, sem overlap), grid de academics vira 1 coluna, nav
vira menu hamburguer com painel full-screen (nao dropdown pequeno). Nenhuma secao esconde
conteudo no mobile — so reflui.

## Iteration Guide
Nova secao entra usando o par `canvas`/`surface-1` como padrao; so promover para `navy` se for
um momento de pausa emocional (missao, depoimento, CTA final) — no maximo 1 a cada 3 secoes,
senao perde o impacto de contraste. Nova cor NUNCA entra fora do frontmatter acima sem
atualizar este arquivo primeiro.
