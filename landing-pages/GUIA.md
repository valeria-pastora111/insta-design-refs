# Módulo de landing pages

Este módulo é a parte do agente que cria landing pages. Ele usa a mesma pasta da marca dos posts (`~/Desktop/<marca>/`), então já sabe quem é a empresa, o público, as cores, as fontes, o tom, o logo e o mascote. Não pergunte de novo o que já está em `marca.md`.

Leia junto:
- `landing-pages/design.md`, a régua de layout, alinhamento, tipografia e design criativo
- `landing-pages/animacoes.md`, que traz as animações, os efeitos e o código pronto
- `modelos/briefing-lp.md`, o modelo do briefing da página

## Fluxo

### 0. Planejar (seguindo o passo 0 do `SKILL.md`)
Antes de abrir qualquer ferramenta, defina em poucas linhas o objetivo da página, as seções, de onde vem cada imagem (Gemini, Pexels ou material da marca), as animações principais e onde a página vai ser publicada.

### 1. Briefing
1. Leia `marca.md` e veja o que já existe em `landing-pages/` na pasta da marca.
2. Preencha o `briefing.md` da página com base em `modelos/briefing-lp.md`. Pergunte ao usuário só o que faltar, de uma vez só e com no máximo 4 perguntas. As que mais faltam são a oferta, o CTA, as provas (números, depoimentos reais, logos de clientes) e o prazo.
3. Crie a pasta `~/Desktop/<marca>/landing-pages/<nome-da-pagina>/` (peça permissão se for a primeira vez).

### 2. Estrutura e copy
Escreva as seções na ordem da página, com o texto exato de cada uma. A estrutura padrão de página de conversão é esta:

1. **Hero**: promessa clara em até 10 palavras, subtítulo que diz para quem é e como, CTA principal e elemento visual forte
2. **Prova rápida**: logos, números ou nota de avaliação logo abaixo do hero
3. **Dor**: o problema que o cliente sente, com as palavras dele
4. **Solução / como funciona**: 3 ou 4 passos
5. **Benefícios**: escritos como resultado, não como funcionalidade
6. **Prova social**: depoimentos reais, cases, prints
7. **Oferta**: o que a pessoa recebe, o preço ou a condição, a garantia
8. **FAQ**: as 5 a 7 objeções mais comuns
9. **CTA final**: repete a promessa e o botão

Ajuste conforme o objetivo (captura de lead é mais curta, venda direta é mais longa). Mostre a estrutura ao usuário antes de ir para o visual, a não ser que ele tenha dito para ir direto.

### 3. Mockup da página inteira no Gemini
Peça ao Gemini **uma imagem da página completa**, desktop, em formato vertical bem alto, para enxergar o design como um todo antes de codar.

- Use o modelo de prompt do fim deste arquivo
- Anexe o logo, o mascote e as fotos do Pexels escolhidas
- Descreva seção por seção, com o texto exato, o layout, as cores em HEX e as fontes
- Se a imagem inteira sair pequena ou ilegível, peça em 2 ou 3 partes (topo, meio, fim) mantendo o mesmo estilo
- Confira contra a estrutura e corrija só a parte que veio errada
- Salve em `mockup/` e mostre ao usuário. **Só passe para o código depois do ok no mockup.**

### 4. Gerar os assets
Com o mockup aprovado, gere separado cada imagem que a página precisa. Tudo de uma vez numa conversa do Gemini, uma imagem por asset, pedindo o mesmo estilo do mockup:

- imagem principal do hero (de preferência com fundo transparente ou fundo liso fácil de recortar)
- ilustrações e ícones das seções, sempre no mesmo traço
- poses do mascote, se tiver
- fundos, texturas e formas decorativas (blobs, grids, brilhos)
- mockups de celular e notebook com a tela do produto

Confira os downloads pela pasta de Downloads (passo 5 do `SKILL.md`), renomeie com nome que diga o que é (`hero-mascote.png`, `icone-passo-1.png`) e mova para `assets/`. Fotos de pessoas vêm do Pexels, como nos posts.

Antes de usar, otimize: converta para WebP, redimensione para o tamanho máximo em que aparece (no máximo 2x) e deixe cada imagem abaixo de 300 KB sempre que der.

### 5. Construir a página
- **Padrão**: um `index.html` com CSS e JS no mesmo arquivo ou em `style.css` e `script.js`, sem framework, e bibliotecas por CDN (GSAP, Lenis). É leve, abre em qualquer lugar e publica fácil.
- **Projeto maior** (várias páginas, formulário com banco, área logada): fale com o usuário antes e proponha um framework (Astro ou Next) e onde publicar.
- Siga `design.md` (grid, espaçamento, tipografia) e `animacoes.md` (efeitos e código).
- Mobile primeiro. A maioria do tráfego de anúncio vem do celular.
- O CTA tem que estar visível sem rolar no celular e se repetir ao longo da página.
- Formulário ou botão de WhatsApp com mensagem pronta, conforme o CTA de `marca.md`.
- Coloque as tags de rastreamento que o usuário passar (Pixel da Meta, GA4, GTM). Nunca invente ID.

### 6. Revisar
Abra a página no navegador e confira:
- [ ] fica igual ao mockup aprovado (ou melhor)
- [ ] celular (375px), tablet (768px) e desktop (1440px) sem nada quebrado ou cortado
- [ ] alinhamento: tudo encaixa no grid, nada "quase alinhado"
- [ ] animações suaves, sem travar a rolagem, e com `prefers-reduced-motion` respeitado
- [ ] textos sem erro de português, botões funcionando, links certos
- [ ] carregamento rápido (imagens leves, nada pesado acima da dobra)
- [ ] contraste de texto legível e botões grandes o bastante para o dedo

Tire prints em escala reduzida só das larguras que importam, para gastar pouco.

### 7. Publicar e registrar
- Pergunte onde publicar (Netlify, Vercel, Cloudflare Pages, hospedagem do cliente) e publique só com o ok do usuário.
- Salve `copy.md` com a estrutura e os textos e um `README.md` curto dizendo como editar.
- Registre a página em `historico-posts.md` da marca, numa seção "Landing pages", com link e data.

## Pasta de cada página

```
~/Desktop/<marca>/landing-pages/<nome-da-pagina>/
  briefing.md      ← objetivo, público, oferta, CTA, provas
  copy.md          ← estrutura e textos finais
  mockup/          ← imagens da página inteira geradas no Gemini
  assets/          ← imagens finais otimizadas (WebP)
  index.html
  style.css
  script.js
  README.md        ← como editar e onde está publicada
```

## Modelo de prompt para o mockup no Gemini

```
Crie o mockup de uma landing page completa, versão desktop (1440px de largura), em uma única imagem vertical bem alta, como um print da página inteira rolada do topo ao rodapé. Design de agência premiado, moderno e criativo.

Estilo fixo:
- Paleta: fundo [#], destaque [#], texto [#], apoio [#]
- Fontes: títulos em [fonte] bold, textos em [fonte] regular
- Grid de 12 colunas com margens laterais largas, muito respiro entre seções
- Logo da marca (anexo) no topo à esquerda
- [mascote anexo, igual à folha do personagem / fotos anexas nas seções indicadas]
- Elementos: [ex.: cards com vidro fosco, brilhos suaves na cor de destaque, formas orgânicas no fundo]

Seções, na ordem:
1. Menu: logo à esquerda, links "[...]", botão "[CTA]" à direita
2. Hero: título "[texto exato]", subtítulo "[texto]", botão "[CTA]", à direita [imagem/mascote/mockup]
3. [seção]: "[textos exatos]", layout [ex.: 3 cards lado a lado com ícone]
...
N. Rodapé: [conteúdo]

Escreva todos os textos exatamente como estão, com os acentos corretos. Alinhe tudo num grid consistente.
```
