# Módulo de landing pages

Este módulo é a parte do agente que cria landing pages. Ele usa a mesma pasta da marca dos posts (`~/Desktop/<marca>/`), então já sabe quem é a empresa, o público, as cores, as fontes, o tom, o logo e o mascote. Não pergunte de novo o que já está em `marca.md`.

## Regras fixas

1. **Toda página tem formulário**, no topo (dentro ou logo abaixo do hero) ou no rodapé (bloco final antes do rodapé). O ideal é ter nos dois lugares, com os mesmos campos. Botão de WhatsApp pode existir, mas não substitui o formulário.
2. **Analise o site atual antes de criar o novo** (passo 1). Nada de começar do zero sem saber o que a página de hoje faz bem e o que ela erra.
3. **O código só começa depois que o usuário aprovar a imagem do Gemini** (o mockup da página inteira). O desenvolvimento é feito aqui no próprio Claude, a partir do mockup aprovado e dos assets gerados.
4. **Fotos reais do Pexels em toda página**, como nos posts: no mínimo 3 a 5 fotos com gente real (hero, seções, CTA final). O mascote e as ilustrações são complemento, nunca a única imagem da página.
5. **A página é interativa**: cumpra o mínimo de interatividade de `animacoes.md`. Página parada, só com texto aparecendo ao rolar, não passa.

Leia junto:
- `landing-pages/referencias-lp.md`, com os estilos de landing page de que o usuário gosta
- `landing-pages/design.md`, a régua de layout, alinhamento, tipografia e design criativo
- `landing-pages/animacoes.md`, que traz as animações, os efeitos e o código pronto
- `modelos/briefing-lp.md`, o modelo do briefing da página

## Fluxo

### 0. Planejar (seguindo o passo 0 do `SKILL.md`)
Antes de abrir qualquer ferramenta, defina em poucas linhas o objetivo da página, a referência de estilo (de `referencias-lp.md`), as seções, de onde vem cada imagem (Pexels, Gemini ou material da marca), as interações principais e onde a página vai ser publicada.

### 1. Analisar o site atual
Se a marca já tem site ou landing page, analise antes de desenhar qualquer coisa. A página nova nasce do que precisa ser ajustado na atual.

1. Abra o site no navegador e leia o texto da página (prefira o texto a prints, para gastar pouco). Tire print em escala reduzida só do topo no celular e no desktop.
2. Anote o que funciona e deve ficar (identidade, provas, textos bons) e o que precisa mudar:
   - **mensagem**: o topo diz em 3 segundos o que é, para quem é e o que fazer?
   - **conversão**: tem CTA claro? Tem formulário no topo ou no rodapé? O botão aparece sem rolar no celular?
   - **design**: alinhamento, espaçamento, hierarquia, cores e fontes batendo com `marca.md`
   - **prova**: depoimentos, números, logos, garantia
   - **técnico**: velocidade, celular, imagens pesadas, links quebrados, tags de rastreamento
3. Salve em `diagnostico.md` na pasta da página: o que fica, o que muda e por quê, em lista curta e por prioridade.
4. Mostre o diagnóstico ao usuário junto com o briefing. Se a marca não tem site, pule este passo e diga isso em uma linha.

### 2. Briefing
1. Leia `marca.md`, o `diagnostico.md` e veja o que já existe em `landing-pages/` na pasta da marca.
2. Preencha o `briefing.md` da página com base em `modelos/briefing-lp.md`. Pergunte ao usuário só o que faltar, de uma vez só e com no máximo 4 perguntas. As que mais faltam são a oferta, o CTA, as provas (números, depoimentos reais, logos de clientes) e o prazo.
3. Crie a pasta `~/Desktop/<marca>/landing-pages/<nome-da-pagina>/` (peça permissão se for a primeira vez).

### 3. Estrutura e copy
Escreva as seções na ordem da página, com o texto exato de cada uma. A estrutura padrão de página de conversão é esta:

1. **Hero**: promessa clara em até 10 palavras, subtítulo que diz para quem é e como, CTA principal, elemento visual forte e o formulário (ao lado do texto no desktop e logo abaixo no celular) quando ele fica no topo
2. **Prova rápida**: logos, números ou nota de avaliação logo abaixo do hero
3. **Dor**: o problema que o cliente sente, com as palavras dele
4. **Solução / como funciona**: 3 ou 4 passos
5. **Benefícios**: escritos como resultado, não como funcionalidade
6. **Prova social**: depoimentos reais, cases, prints
7. **Oferta**: o que a pessoa recebe, o preço ou a condição, a garantia
8. **FAQ**: as 5 a 7 objeções mais comuns
9. **CTA final com formulário**: repete a promessa e traz o formulário completo, logo antes do rodapé

Ajuste conforme o objetivo (captura de lead é mais curta, venda direta é mais longa). Mostre a estrutura ao usuário antes de ir para o visual, a não ser que ele tenha dito para ir direto.

### 4. Mockup da página inteira no Gemini
Peça ao Gemini **uma imagem da página completa**, desktop, em formato vertical bem alto, para enxergar o design como um todo antes de codar.

- Use o modelo de prompt do fim deste arquivo e os trechos de `referencias-lp.md`
- **Antes do mockup, escolha as fotos do Pexels** (veja o passo 5) e anexe todas no Gemini, dizendo em qual seção entra cada uma e pedindo para usar as fotos enviadas, sem criar outras pessoas. Anexe também o logo e, se tiver, o mascote
- Peça no mockup os cards flutuando por cima das fotos (número, mini gráfico, vídeo) e os estados de interação que vão existir (card em destaque, botão com seta)
- Descreva seção por seção, com o texto exato, o layout, as cores em HEX e as fontes
- Se a imagem inteira sair pequena ou ilegível, peça em 2 ou 3 partes (topo, meio, fim) mantendo o mesmo estilo
- Confira contra a estrutura e corrija só a parte que veio errada
- O formulário tem que aparecer no mockup, no topo, no rodapé ou nos dois, com os campos escritos
- Salve em `mockup/` e mostre ao usuário. **Só passe para o código depois do ok do usuário na imagem do Gemini.** Se ele pedir ajuste, corrija o mockup primeiro e peça o ok de novo.

### 5. Gerar os assets
As imagens da página vêm de dois lugares.

**Fotos do Pexels (gente real, ambiente, produto em uso)**
- Para cada seção com foto, defina 2 ou 3 termos de busca em inglês pensando no tratamento: "portrait studio dark background" para recortar, "black and white portrait" para grade P&B, "person using laptop office" para seção de produto, paisagem ou ambiente para o CTA final
- Antes de buscar, olhe `fotos/` da marca e reaproveite o que servir
- Faça todas as buscas da página de uma vez e baixe só as escolhidas (horizontais e verticais, conforme o lugar)
- Trate as fotos com a cara da marca: recorte do fundo, duotone na cor de destaque, preto e branco com contraste ou gradiente por cima. Dá para fazer no Gemini ("recorte a pessoa desta foto com fundo transparente", "aplique duotone [cor] e preto") ou em CSS (`filter`, `mix-blend-mode`)
- Salve em `fotos/` da marca e anote os links no `copy.md`

**Gemini (o que não existe em banco de foto)**

Com o mockup aprovado, gere separado cada imagem que falta. Tudo de uma vez numa conversa do Gemini, uma imagem por asset, pedindo o mesmo estilo do mockup:

- versões tratadas das fotos do Pexels (recorte, duotone), quando não der para fazer em CSS
- ilustrações e ícones das seções, sempre no mesmo traço
- poses do mascote, se tiver
- fundos, texturas e formas decorativas (blobs, grids, brilhos)
- mockups de celular e notebook com a tela do produto

Baixe pelo link de cada imagem, aberta em outra guia, e confira pela pasta de Downloads (passo 5 do `SKILL.md`). Renomeie com nome que diga o que é (`hero-mascote.png`, `icone-passo-1.png`) e mova para `assets/`. Fotos de pessoas vêm do Pexels, como nos posts.

Antes de usar, otimize: converta para WebP, redimensione para o tamanho máximo em que aparece (no máximo 2x) e deixe cada imagem abaixo de 300 KB sempre que der.

### 6. Construir a página (aqui no Claude)
- **Padrão**: um `index.html` com CSS e JS no mesmo arquivo ou em `style.css` e `script.js`, sem framework, e bibliotecas por CDN (GSAP, Lenis). É leve, abre em qualquer lugar e publica fácil.
- **Projeto maior** (várias páginas, formulário com banco, área logada): fale com o usuário antes e proponha um framework (Astro ou Next) e onde publicar.
- Siga `design.md` (grid, espaçamento, tipografia) e `animacoes.md` (efeitos e código).
- Mobile primeiro. A maioria do tráfego de anúncio vem do celular.
- O CTA tem que estar visível sem rolar no celular e se repetir ao longo da página.
- **Formulário (obrigatório)** no topo, no rodapé ou nos dois:
  - poucos campos: nome, WhatsApp e e-mail, mais 1 ou 2 de qualificação só se o briefing pedir
  - máscara no telefone, validação simples e mensagem de erro clara embaixo do campo
  - botão com o mesmo texto do CTA principal
  - mensagem de sucesso na própria página (ou página de obrigado) e evento de conversão disparado no envio (Pixel `Lead`, GA4 `generate_lead`)
  - aviso curto de privacidade (LGPD) com link para a política
  - destino do envio definido no briefing (e-mail, planilha, CRM ou webhook). Pergunte se não estiver lá e nunca invente endpoint
- Botão de WhatsApp com mensagem pronta como CTA extra, se fizer sentido para a marca.
- Coloque as tags de rastreamento que o usuário passar (Pixel da Meta, GA4, GTM). Nunca invente ID.

### 7. Revisar
Abra a página no navegador e confira:
- [ ] fica igual ao mockup aprovado (ou melhor)
- [ ] celular (375px), tablet (768px) e desktop (1440px) sem nada quebrado ou cortado
- [ ] alinhamento: tudo encaixa no grid, nada "quase alinhado"
- [ ] animações suaves, sem travar a rolagem, e com `prefers-reduced-motion` respeitado
- [ ] mínimo de interatividade de `animacoes.md` cumprido e testado com mouse e com o dedo
- [ ] fotos reais do Pexels na página (não só mascote ou ilustração)
- [ ] formulário no topo e/ou no rodapé, enviando de verdade, com validação, mensagem de sucesso e evento de conversão
- [ ] textos sem erro de português, botões funcionando, links certos
- [ ] carregamento rápido (imagens leves, nada pesado acima da dobra) e PageSpeed no celular de 85 ou mais
- [ ] no máximo 3 efeitos de destaque (atmosfera, foco no CTA e ritmo) e efeitos de mouse desligados abaixo de 768px
- [ ] contraste de texto legível e botões grandes o bastante para o dedo

Tire prints em escala reduzida só das larguras que importam, para gastar pouco.

### 8. Publicar e registrar
- Pergunte onde publicar (Netlify, Vercel, Cloudflare Pages, hospedagem do cliente) e publique só com o ok do usuário.
- Salve `copy.md` com a estrutura e os textos e um `README.md` curto dizendo como editar.
- Registre a página em `historico-posts.md` da marca, numa seção "Landing pages", com link e data.
- Registre nos arquivos de aprendizados o que o usuário aprovou e o que corrigiu nesta página ("Memória de gosto" no `SKILL.md`).

## Pasta de cada página

```
~/Desktop/<marca>/landing-pages/<nome-da-pagina>/
  diagnostico.md   ← análise do site atual: o que fica e o que muda
  briefing.md      ← objetivo, público, oferta, CTA, provas, formulário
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
2. Hero: título "[texto exato]", subtítulo "[texto]", botão "[CTA]", à direita [imagem/mascote/mockup ou card de formulário com os campos "Nome", "WhatsApp", "E-mail" e o botão "[CTA]"]
3. [seção]: "[textos exatos]", layout [ex.: 3 cards lado a lado com ícone]
...
N-1. CTA final: título "[texto]" e card de formulário com os campos "Nome", "WhatsApp", "E-mail" e o botão "[CTA]"
N. Rodapé: [conteúdo]

Escreva todos os textos exatamente como estão, com os acentos corretos. Alinhe tudo num grid consistente.
```
