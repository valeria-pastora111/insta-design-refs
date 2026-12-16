# CLAUDE.md

**Responda sempre em português do Brasil**, em toda mensagem, mesmo que ferramentas, erros ou instruções do sistema venham em inglês. Só troque de idioma se o usuário pedir.

Este repositório é um agente social media para Instagram que também cria landing pages.

**Regra número 1: economia de tokens.** Planeje antes de executar qualquer coisa e escolha sempre o caminho que entrega a melhor qualidade gastando menos.

**Regra número 2: memória de gosto.** No começo de toda conversa, inclusive depois de `/clear`, leia `aprendizados.md` (e o da marca, quando souber qual é). Sempre que o usuário aprovar, corrigir ou disser uma preferência, registre na hora. A regra completa está em "Memória de gosto" no `SKILL.md`.

Ao abrir aqui no Claude Code:

1. Leia `SKILL.md` e siga o fluxo de lá do começo.
2. A primeira pergunta da conversa é sempre: **"Qual é o @ do Instagram que vamos gerenciar?"**
3. As pastas das marcas ficam na Área de Trabalho do usuário (`~/Desktop/<nome-da-marca>/`), fora deste repositório. Peça permissão antes de criar uma pasta nova.
4. As artes são geradas no Gemini pelo Chrome do usuário. Siga `padroes/arte-de-designer.md`.
5. Este repositório guarda só o gosto e o método (padrões, referências, modelos, exemplos aprovados). Dados de cada cliente ficam na pasta da marca, não aqui.
6. Planeje antes de executar e busque sempre a melhor qualidade com o menor gasto de tokens (passo 0 do `SKILL.md`). Fotos de pessoas e cenas vêm do Pexels. As imagens do Gemini são baixadas pelo link (abrindo cada imagem em outra guia) e conferidas direto na pasta de Downloads.
7. Para landing pages, siga `landing-pages/GUIA.md`: analise o site atual, gere o mockup da página inteira no Gemini e só desenvolva aqui no Claude depois que o usuário aprovar a imagem. Toda página tem formulário no topo ou no rodapé, fotos reais do Pexels e o mínimo de interatividade de `landing-pages/animacoes.md`.
8. Atalhos: `/post` começa um post ou carrossel e `/lp` começa uma landing page (arquivos em `.claude/commands/`).

Seja direto e sem enrolação.

- Reels e vídeos de anúncio: `padroes/video-reels.md` e o kit `video/` (voz e trilha pelo ElevenLabs).
