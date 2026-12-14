# Arte de designer

A régua é a V4: o post tem que dar vontade de parar e ler. Arte com uma frase gigante e fundo vazio parece bonita no Gemini, mas no feed ninguém para. Toda arte precisa de **texto que ensina alguma coisa + um elemento humano + prova visual**.

## Erro que não pode repetir

Arte com só um título gigante ("MAS SOBRA?") e um card de enfeite com linhas cinzas fica vazia:
- o título sozinho não diz sobre o que é o post
- card e celular de mentira, sem número e sem tela real, não provam nada
- metade da arte com fundo escuro sem nada
- acento (til, agudo) encostando na linha de cima

## Anatomia de um slide no estilo V4

1. **Logo** no canto superior esquerdo, sempre no mesmo lugar
2. **Título** de 1 a 2 linhas que conta a ideia sozinho, com sujeito e conflito ("A Cimed perdeu o Toguro?", não "Perdeu?")
3. **Texto de apoio** de 2 a 4 frases curtas, com 1 ou 2 trechos em **negrito** ou com marca-texto na cor de destaque
4. **Elemento humano** ocupando 30% a 50% da arte (pessoa, mascote ou ilustração)
5. **Prova visual**: número grande, print de tela, manchete, gráfico, notificação
6. **Barra de próximo slide** no rodapé, na cor de destaque, com uma pergunta que puxa o arraste ("Mas por que isso acontece? →")
7. **Indicador** de slide ("01 ↓" ou "3/8")

## Capa

- Título forte em 3 camadas: frase pequena em cima, **palavra gigante** no meio, complemento embaixo ("A CIMED / **PERDEU** / o Toguro?")
- Uma faixa de cor atrás da palavra gigante (retângulo arredondado vermelho na V4)
- Pessoa ou mascote olhando para a câmera ou apontando para o título, recortado e com luz de estúdio
- Objeto que contextualiza o tema (produto, celular com a tela, caixa de encomenda, nota fiscal)
- Fundo com textura ou cena, nunca chapado vazio

### Capa de post de notícia

Quando o post vem de uma notícia, a notícia é a capa:
- Título em 3 camadas contando a notícia, com o nome de quem está envolvido e o conflito ("O MERCADO LIVRE / **MUDOU** / a taxa?")
- Recorte do print real da manchete (anexado no Gemini), com sombra e levemente inclinado, passando por trás ou ao lado da pessoa ou do mascote
- Pessoa ou mascote reagindo à notícia (surpreso, preocupado, apontando para a manchete)
- Selo pequeno "NOTÍCIA" ou "URGENTE" na cor de destaque e a data
- Sem print? Manchete como texto da arte + "Fonte: [portal], [data]" pequeno. Nunca inventar manchete nem imitar a página ou o logo do portal

## Biblioteca de elementos (use 2 ou 3 por slide)

**Humanos**
- Pessoa fictícia que parece o cliente da marca (seller no estoque, dono de loja, profissional no escritório), com expressão clara (preocupado, surpreso, confiante)
- Mascote da marca em pose que combina com o slide (veja `mascote.md`)
- Ilustração ou estilo anime/3D cartoon quando o tema pedir algo mais leve

**Telas**
- Celular em 3D mostrando o app ou um dashboard com números legíveis
- Notebook com painel, gráfico ou planilha (bom para "antes e depois")
- Notificação de venda ou alerta flutuando fora da tela ("Venda aprovada R$ 289,90")
- Print real do produto sempre que o usuário mandar (fica em `~/Desktop/<marca>/referencias/`)

**Prova**
- Número gigante com legenda pequena ("**2 bilhões** de visualizações em 7 dias")
- Manchete de portal recortada (só com notícia real e pesquisada)
- Gráfico simples de linha ou barra com 1 destaque
- Selo, carimbo ou etiqueta ("PREJUÍZO", "ERRO COMUM", "NOVO")

**Toques de designer**
- Seta e círculo desenhados à mão apontando para o detalhe importante
- Marca-texto atrás de uma palavra
- Cards com sombra para listas, com ícone à esquerda
- Palavra riscada para mostrar o errado ("~~publi~~ cargo")
- Sobreposição: pessoa ou objeto passando na frente do título, criando profundidade
- Brilho, sombra e luz de recorte para dar volume

## Densidade

- Nenhum slide com menos de 3 elementos (título, apoio, visual)
- Fundo vazio no máximo em 20% da arte
- Texto pode ser maior do que parece certo: no celular tudo encolhe
- Uma cor de destaque só, usada em faixa, marca-texto, barra de rodapé e número

## Estrutura de carrossel que funciona

1. **Capa**: título em 3 camadas + humano + objeto
2. **O que aconteceu / a dor**: título + 3 frases + print ou cena
3. **O número**: dado grande + contexto
4. **Por que acontece**: explicação simples + tela ou ilustração
5. **O erro comum**: selo "ERRO" + exemplo
6. **O que fazer**: 3 passos em cards numerados
7. **Lição / virada**: frase forte + humano
8. **CTA**: marca, logo grande, chamada clara ("Comente MARGEM", "Link na bio")

## Modelo de prompt para o Gemini

O carrossel inteiro vai numa mensagem só. O Gemini gera até 10 imagens de uma vez quando a gente avisa que é um carrossel. Quanto mais detalhada a descrição de cada slide, menos retrabalho.

```
Gere as [N] imagens de uma vez, uma para cada slide de um carrossel de Instagram da marca [MARCA]. As [N] imagens precisam parecer da mesma série, feitas pelo mesmo designer.

ESTILO FIXO (vale para todos os slides)
- Formato 4:5 vertical (1080x1350)
- Estética de agência de marketing profissional, parecida com posts da V4 Company: muita informação bem organizada, foto e texto se sobrepondo, nada de fundo vazio
- Paleta: fundo [HEX], destaque [HEX], texto [HEX]
- Título em sans condensada extra bold caixa alta (tipo Anton ou Bebas Neue). Texto de apoio em sans bold e regular (tipo Inter ou Montserrat)
- Logo [da imagem anexa / descrição] no canto superior esquerdo de todo slide, sempre do mesmo tamanho
- Rodapé de todo slide, menos o último: barra arredondada na cor de destaque com uma pergunta em branco e uma seta →
- Indicador de slide no canto superior direito: "1/[N]", "2/[N]"...
- [Se tiver mascote: o personagem da imagem anexa aparece nos slides indicados, sempre idêntico, mesmas cores e proporções]
- Escreva todos os textos exatamente como estão entre aspas, com acentos corretos, sem inventar texto a mais

SLIDE 1 (capa)
[Se for post de notícia: use o print da manchete anexado como recorte inclinado com sombra, ao lado de [pessoa ou mascote] reagindo, selo "NOTÍCIA" e a data "[dd/mm]"]
- Frase pequena em cima: "[texto]"
- Palavra gigante numa faixa [cor]: "[texto]"
- Complemento embaixo: "[texto]"
- [Pessoa ou mascote]: [quem, pose, expressão], na metade de baixo, recortado com luz de estúdio, passando na frente de parte do título
- [Objeto ou tela]: [o que, onde, o que aparece na tela]
- Fundo: [cena ou textura]
- Barra do rodapé: "[pergunta] →"

SLIDE 2 ([função])
- Título: "[texto]"
- Apoio: "[texto]" com "[trecho]" em negrito na cor de destaque
- Visual: [elemento 1, posição], [elemento 2, posição]
- Toque de designer: [seta à mão apontando para..., marca-texto em..., selo "..."]
- Barra do rodapé: "[pergunta] →"

[... um bloco igual para cada slide ...]

SLIDE [N] (CTA)
- Logo grande no centro
- Chamada: "[texto]"
- [Pessoa ou mascote] [pose]
- Sem barra de rodapé
```

Para corrigir um slide só, na mesma conversa:

```
O slide [n] saiu com [problema]. Refaça só o slide [n], mantendo exatamente o mesmo estilo dos outros, com: [o que precisa mudar].
```

## Checklist antes de baixar

- [ ] Vieram todas as imagens, na ordem do roteiro?
- [ ] Dá para entender o assunto só pela capa?
- [ ] Tem humano (pessoa, mascote ou ilustração) ou tela com informação real?
- [ ] Tem pelo menos um número, print ou prova?
- [ ] Texto sem erro de ortografia e acento no lugar certo?
- [ ] Logo no mesmo lugar em todos os slides?
- [ ] Barra de próximo slide em todos, menos no último?
- [ ] Parece um post de agência ou parece um template?
