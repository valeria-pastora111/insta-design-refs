# Reels e vídeos de anúncio (qualquer marca)

Este é o método para criar Reels de 15 a 45 s com motion graphics em HTML, voz de IA, efeitos e trilha própria. Foi testado em Reels de captação e de oferta. Serve para qualquer marca: o que muda é só `marca.md` (cores, fontes, logo, mascote) e o roteiro.

**Regras fixas**
- Vídeo é entregue como arquivo na pasta da marca. **Nunca poste um Reels nem suba anúncio no Meta Ads sem o sim claro do usuário.**
- Sem resultado, cliente, depoimento ou número inventado. Marca nova não tem prova social: use o perfil real como prova.
- A oferta do vídeo (ex.: diagnóstico grátis) é decisão do usuário. Confirme que ele vai cumprir antes de gastar créditos.
- Áudio de trilha em alta do Instagram é licenciado: não dá para baixar nem embutir. A trilha do vídeo é própria (ElevenLabs). Música em alta só dentro do app, na hora de postar.
- Texto e legenda fora dos últimos ~350 px da tela e da lateral direita (a interface do Reels cobre).
- Fale com o segmento, nunca com traço pessoal de quem vê (política do Meta). Sem promessa de resultado garantido.

## 1. Pasta de cada vídeo

```
~/Desktop/<marca>/reels/AAAA-MM-DD-tema/        (ou artes/…/reels/ quando for anúncio)
  copy.md          roteiro, legenda, texto do anúncio, o que foi usado
  fonte/           cópia de ~/.claude/skills/insta-design-refs/video/motor/ (index.html, motor.js, projeto.js, assets/)
    assets/        logo, mascote, fotos da marca
    audio/         fala-0.mp3, fala-1.mp3… (ElevenLabs) e trilha.mp3
  reels-<tema>.mp4 versão final
```

Ferramentas do kit, em `~/.claude/skills/insta-design-refs/video/`:

| Arquivo | Para que serve |
|---|---|
| `motor/` | Motor em HTML. Só o `projeto.js` muda por vídeo |
| `gravar.js` | Grava os quadros (puppeteer + Chrome). `--teste 3 8` tira só alguns quadros |
| `tempos.js` | Mede as pausas de uma fala para a legenda palavra a palavra |
| `mixar.py` | Mixa voz + efeitos + trilha e exporta o MP4 |
| `sfx/` | 8 efeitos prontos: pop, thud, ding, whoosh, riser, scribble, tick |

Instalação (uma vez): `cd ~/.claude/skills/insta-design-refs/video && npm install`. Precisa de Chrome, Node e ffmpeg (`brew install ffmpeg`).

## 2. Roteiro (30 a 45 s)

Use `modelos/roteiro-reels.md`. Estrutura que funcionou, uma fala curta por cena (6 falas de 4 a 10 s):
1. **Gancho** (0–5 s): pergunta ou dor do segmento. É o que para a rolagem.
2. **Dor**: por que o problema acontece (falta de tempo, de ideia).
3. **Solução**: o que a marca faz, em uma frase.
4. **Como funciona**: 3 passos.
5. **Prova**: o perfil real, os posts reais, número verdadeiro. Sem prova, mostre o trabalho.
6. **Oferta + CTA**: o que a pessoa ganha e o que fazer ("Chama no WhatsApp").

Formatos que mais engajam em Reels (estudo de 15/12/2026): pergunta no topo, comparação A x B, antes/depois, legenda grande e curta palavra por palavra, duração curta (15 a 30 s) para alcance. Para anúncio de oferta, até 45 s.

## 3. Gerar os áudios com o ElevenLabs (obrigatório)

**Toda voz e toda trilha do Reels vêm do ElevenLabs** (conector "Elevenlabs MCP", ferramentas `mcp__…__creative_*`). Não use a voz do Mac: soa robótica. Se o conector não estiver ligado, peça ao usuário para conectá-lo. Nunca peça nem digite chave de API.

Carregue as ferramentas com `ToolSearch` (ex.: `select:mcp__<id>__creative_generate_speech,…creative_get_generations,…creative_list_voices`).

### 3.1 Narração
1. Escolha a voz uma vez por marca e anote em `marca.md`. Liste com `creative_list_voices` (filtre pt-BR). A SocialFixo usa **Maria – Energetic & Clear** (`2780Xtop6YGtIXFrWSAy`).
2. Gere **uma fala por chamada** de `creative_generate_speech` (modelo `eleven_v3`, `generations_count: 1`). Falas separadas permitem trocar uma só sem regerar tudo e posicionar cada uma na cena certa.
3. Escreva o texto como se fala: frases curtas, vírgulas onde há respiro, números por extenso ("três, cinco ou sete"), nome da marca como se pronuncia. Sem emoji.
4. Pegue o resultado com `creative_get_generations` e baixe o `preview_url` (mp3) com `curl -o audio/fala-N.mp3 "<url>"`. Se usar a versão em alta (`full_res_url`), copie a URL assinada **inteira com todo o texto depois do `?`**: cortar a URL devolve um arquivo de erro de ~419 bytes. Confira o tamanho do arquivo baixado.
5. Ouça/meça: `node video/tempos.js audio/fala-N.mp3`. Cole `dur` e `seg` na fala do `projeto.js`.
6. **Custo:** cerca de 70 créditos por fala de 5 a 8 s (≈355 para 5 falas; uma fala de 10 s custou ≈134). Para trocar só o final de um vídeo, regere só aquela fala. Avise o usuário do gasto antes de rodar muitas.

### 3.2 Trilha de fundo
- Gere música instrumental própria pelo ElevenLabs com um fluxo: `creative_create_flow`, adicione o nó de música (veja o nome exato em `creative_get_flow_node_types`; foi usado o modelo `eleven_music_v2_5`), `creative_run_flow_nodes`, e pegue o mp3 em `creative_get_generations`. Custo: ≈465 créditos para ~30 s. Use `estimate_only` antes em execuções grandes.
- Prompt de exemplo: "trilha instrumental moderna e animada, batida leve, sem voz, energia média, 30 segundos, para vídeo de marketing". Combine o clima com a marca (séria para advocacia, leve para varejo).
- Se a trilha for mais curta que o vídeo, o `mixar.py` repete com crossfade de 3 s. A trilha entra a 55% e **abaixa sozinha quando a voz fala** (sidechain).

### 3.3 Efeitos sonoros
Já estão prontos em `video/sfx/` e o motor dispara sozinho (pop nas entradas, thud nos carimbos, ding no botão, whoosh nas transições). Não gaste crédito com isso, a menos que a marca precise de um som específico.

## 4. Imagens do vídeo
- **Fotos reais** do Pexels para gente e ambiente, e capas reais dos posts da marca como prova (viram a grade do celular).
- **Cenas 3D de fundo** (opcional): gere pelo ElevenLabs (`creative_generate_image`, modelo `gemini-nano-banana-3`, `aspect_ratio` 9:16, ≈204 créditos cada) ou pelo Gemini no Chrome. No Gemini, o Chrome só deixa baixar 1 arquivo automático por vez: espere ~20 s entre downloads e confira em `~/Downloads`. Fundo creme: use opacidade 0.3 a 0.6 (o motor já aplica `multiply`).
- Mascote: poses recortadas em PNG (`mascote:` no `projeto.js`), no círculo do canto. Muda de pose por cena.
- Nada de pessoa famosa real gerada por IA.

## 5. Montar o `projeto.js`
Edite só ele (veja o exemplo comentado). Resumo:
- `marca`: cores, fontes e logos da `marca.md`.
- `falas`: texto, `inicio` (segundo em que a fala começa no vídeo), `audio`, `dur`, `seg`.
- `cenas`: `ini`, `fim`, `fundo` (preto, creme, cor, destaque), `imagemFundo`, `pose` do mascote e `itens`.
- Tipos de item: `texto` (anim subir, slam, pop, cair; fontes serif/hand), `selo` (carimbo), `cartao` (passo numerado), `pilula` (círculo com número), `imagem`, `celular` (mockup com grade de capas), `botao` (CTA com confete).
- `em` sincroniza com a voz: `"f2.7"` = palavra 7 da fala 2 (começa em 0). Use `"f2.7-0.03"` para entrar um pouco antes da palavra.
- Varie o tipo de tela a cada cena (título, cartões, celular, CTA). Transições entre cenas são automáticas (nunca corte seco).
- Para cenas que o kit não cobre, acrescente HTML/CSS no `index.html` e uma função de animação no `motor.js`, mantendo a regra: tudo é função do tempo `t`.

## 6. Gravar, mixar, exportar
```bash
cd ~/.claude/skills/insta-design-refs/video
node gravar.js <pasta>/fonte --teste 1.5 8 20 28     # confira os quadros antes de gravar tudo
node gravar.js <pasta>/fonte                          # grava todos os quadros (30 fps, 1080x1920)
python3 mixar.py <pasta>/fonte --trilha <pasta>/fonte/audio/trilha.mp3 --saida reels-<tema>.mp4
```
- Gravar 40 s leva vários minutos: rode em segundo plano. Para refazer só um trecho: `START=900 END=1100 node gravar.js …`.
- Confira antes de gravar tudo: texto cortado, texto branco em fundo claro, sobreposição de elementos, legenda na zona segura. Monte uma folha de contato dos quadros (`ffmpeg … hstack`) e olhe.
- O mixador normaliza em -14 LUFS e exporta H.264/AAC, `crf 24`, `faststart`. Duração final tem que bater com `duracao` do projeto e respeitar o limite (45 s para anúncio).
- Entregue com `SendUserFile` o MP4 (e as imagens estáticas do mesmo anúncio) e diga: o que foi feito, o que **não** foi conferido (ex.: áudio não ouvido) e que nada foi postado.

## 7. Registro
- `historico-posts.md`: linha do vídeo, status **criado** (e **postado** só quando o usuário disser).
- `aprendizados.md` da marca: o que o usuário aprovou ou mandou mudar (oferta, tom, voz).
- `copy.md` do vídeo: roteiro, legenda, texto do anúncio (texto principal, título, descrição, botão), público sugerido.

## 8. Erros que já aconteceram
- URL assinada do ElevenLabs cortada → arquivo de 419 bytes. Use a URL completa.
- Download do Gemini feito rápido demais perde o arquivo. Espere ~20 s e liste `~/Downloads`.
- `wait` do Chrome acima de 10 s falha: use duas esperas.
- Texto branco sobre cartão branco: cartões usam texto escuro (já corrigido no kit).
- Texto grande demais cortado na lateral: limite a ~84 px em 2 linhas ou reduza.
- Elemento sobreposto ao carimbo/selo: confira com `--teste` nos instantes das entradas.
- `sed -i` no macOS exige `-i ''`.
- Parar só processos que você mesmo iniciou (por id). Porta ocupada por outro programa não é sua.
- Não passe do limite: Reels de anúncio até 45 s; gancho nos primeiros 3 s.
