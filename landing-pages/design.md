# Design de landing page

A página tem que parecer feita por uma agência boa: limpa, alinhada, com hierarquia clara e um ou dois momentos de "uau". Criatividade sem alinhamento parece amador. Alinhamento sem criatividade parece template.

## Grid e alinhamento
- **Container**: largura máxima de 1200 a 1280px, centralizado, com margem lateral de 24px no celular e de 48 a 80px no desktop.
- **Grid de 12 colunas** no desktop (gap de 24 a 32px), 4 colunas no celular. Todo bloco começa e termina numa coluna.
- **Uma linha de alinhamento por seção**. Se o título está alinhado à esquerda, o texto, o botão e a lista também ficam. Misturar centralizado com esquerda na mesma seção é o erro mais comum.
- **Centralizado** só em hero curto, CTA final e títulos de seção com pouco texto. Texto longo sempre à esquerda.
- **Largura de leitura**: parágrafo com 45 a 75 caracteres por linha (`max-width: 60ch`).
- **Alinhamento ótico**: ícone e texto alinhados pelo centro da primeira linha. Botão com o texto centralizado de verdade. Imagens com fundo transparente às vezes precisam de um ajuste de alguns pixels para "parecer" alinhadas.

## Espaçamento
- Use uma escala fixa baseada em 8: **4, 8, 16, 24, 32, 48, 64, 96, 128**. Nada de 13px ou 37px.
- Entre seções: 96 a 160px no desktop e 64 a 96px no celular.
- Dentro do card: 24 a 32px de respiro interno.
- Os elementos relacionados ficam mais perto entre si do que dos outros (título colado no subtítulo, longe da seção anterior).
- Na dúvida, mais respiro.

## Tipografia
- No máximo 2 famílias (uma para títulos e uma para texto) ou uma só variando o peso.
- **Escala com `clamp()`** para crescer junto com a tela:
  - H1: `clamp(2.5rem, 6vw, 5rem)`, peso 700 a 800, entrelinha 1.05, letras levemente juntas (`letter-spacing: -0.02em`)
  - H2: `clamp(2rem, 4vw, 3.25rem)`, entrelinha 1.1
  - H3: 1.25 a 1.5rem
  - Texto: 1 a 1.125rem, entrelinha 1.6
  - Rótulo/eyebrow: 0.75 a 0.875rem, caixa alta, `letter-spacing: 0.12em`
- Destaque uma palavra por título (cor, itálico, marca-texto ou sublinhado desenhado), como nos posts.
- Fontes boas e gratuitas: Inter, Manrope, Plus Jakarta Sans, Sora, Space Grotesk, Clash Display, Satoshi, General Sans (Fontshare) e Instrument Serif (para contraste elegante).

## Cor
- Use as cores de `marca.md`. Uma cor de destaque só para CTA e detalhes. O resto é neutro.
- **Regra 60-30-10**: 60% fundo, 30% superfícies e texto, 10% destaque.
- Alterne o fundo das seções (claro e escuro, ou dois tons próximos) para separar sem usar linha.
- O contraste de texto tem que passar no mínimo 4.5:1. O botão principal tem que ser o elemento de maior contraste da tela.

## Hierarquia e conversão
- Em 3 segundos a pessoa tem que entender o que é, para quem é e o que fazer.
- **Um CTA principal** com o mesmo texto e a mesma cor na página toda. O CTA secundário vai como link ou botão fantasma.
- O botão diz o que a pessoa ganha ("Quero meu diagnóstico grátis"), não "Enviar".
- A prova fica perto do CTA (número, selo, depoimento curto embaixo do botão).
- Tire o menu ou deixe ele mínimo em página de anúncio, para não ter fuga.

## Design criativo (o que deixa a página memorável)
Antes de escolher, olhe `referencias-lp.md`: é o gosto do usuário. Foto real do Pexels com tratamento (recorte, duotone, P&B) e cards flutuando por cima são a base de quase todas.

Escolha **um conceito visual** e leve ele até o fim, em vez de espalhar 10 efeitos. Exemplos:
- **Mascote guia**: o mascote aparece em cada seção numa pose diferente, apontando para o conteúdo
- **Produto protagonista**: o celular ou a tela do produto acompanha a rolagem e muda de tela a cada seção
- **Bento grid**: benefícios em cards de tamanhos diferentes, como uma caixa de bentô
- **Tipografia gigante**: título que ocupa a tela toda, com uma palavra em contorno ou com imagem dentro
- **Linha que conecta**: uma linha ou um caminho em SVG que se desenha conforme a rolagem e liga as seções
- **Antes e depois**: um controle deslizante comparando dois estados
- **Glass e brilho** (estilo Skale): fundo escuro, cards de vidro fosco e brilho na cor da marca seguindo o mouse
- **Recortes e colagem** (estilo V4): pessoas recortadas, prints inclinados com sombra, setas desenhadas à mão

Toques que valem a pena: grão sutil no fundo (noise), gradiente em malha (mesh), bordas com brilho, sombra colorida (na cor do elemento, não preta), cursor personalizado em áreas interativas, números que contam até o valor.

## Responsivo
- Desenhe e teste primeiro em 375px, depois em 768px e em 1440px.
- No celular, colunas viram pilha, imagem decorativa diminui ou some e o botão ocupa a largura toda.
- A área de toque é de no mínimo 44x44px.
- Nada de texto em imagem: todo texto é HTML (bom para SEO, para tradução e para editar).

## Performance e acessibilidade
- Imagem em WebP, com `width` e `height` definidos e `loading="lazy"` em tudo abaixo da dobra.
- A imagem do hero sem lazy e com `fetchpriority="high"`.
- Fontes com `font-display: swap` e no máximo 2 ou 3 pesos.
- `alt` descritivo nas imagens que informam, e `alt=""` nas decorativas.
- HTML semântico (`header`, `main`, `section`, `footer`, um só `h1`).
- Meta tags de compartilhamento (título, descrição, imagem do Open Graph) e favicon.
