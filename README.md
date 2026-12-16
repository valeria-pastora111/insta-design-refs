# insta-design-refs

Agente social media para Instagram que roda no Claude Code. Você informa o @ da sua marca e ele monta uma pasta da marca na sua Área de Trabalho, cria pauta, copy e artes no estilo V4 (geradas no Gemini pelo seu Chrome) e guarda o histórico para nunca repetir post.

## Como instalar no Claude Code

**O que você precisa**
- [Claude Code](https://code.claude.com/docs/en/quickstart) instalado e logado com uma conta Claude (Pro, Max, Team ou Enterprise)
- Google Chrome com a extensão [Claude in Chrome](https://chromewebstore.google.com/detail/claude/fcoeoabgfenejglbffodgkkbkcdhcgfn), logada na mesma conta do Claude Code
- Uma conta Google com acesso ao [Gemini](https://gemini.google.com), aberta no mesmo Chrome

**1. Clone o repositório na pasta de skills do Claude Code**

No Mac ou Linux:

```bash
mkdir -p ~/.claude/skills
git clone https://github.com/valeria-pastora111/insta-design-refs.git ~/.claude/skills/insta-design-refs
```

No Windows (PowerShell):

```powershell
git clone https://github.com/valeria-pastora111/insta-design-refs.git "$env:USERPROFILE\.claude\skills\insta-design-refs"
```

**2. Abra o Claude Code com o Chrome ligado**

```bash
claude --chrome
```

Para não precisar do `--chrome` toda vez, digite `/chrome` dentro do Claude Code e ative a opção de deixar ligado por padrão.

**3. Chame o agente**

Digite `/insta-design-refs`. Ele vai perguntar qual é o @ do Instagram da sua marca e seguir o fluxo a partir daí. Ele também entra sozinho quando você pede algo como "cria um carrossel para a minha marca".

**Para o Claude falar sempre em português**

O agente já pede para responder em português do Brasil. Para garantir isso em toda conversa do Claude Code, mesmo antes de chamar o agente, rode uma vez:

```bash
mkdir -p ~/.claude && echo "Responda sempre em português do Brasil." >> ~/.claude/CLAUDE.md
```

O arquivo `~/.claude/CLAUDE.md` vale para todas as pastas em que você abrir o Claude Code.

**Para atualizar**

```bash
cd ~/.claude/skills/insta-design-refs && git pull
```

**Se der problema**
- "Browser extension is not connected": confira se a extensão está logada na mesma conta do Claude Code e rode `/chrome` para reconectar
- O Claude respondeu em inglês: rode o comando da seção "Para o Claude falar sempre em português" e abra o Claude Code de novo
- O Mac pede permissão para acessar a Mesa: aceite, é onde fica a pasta da marca
- [Guia oficial do Chrome no Claude Code](https://code.claude.com/docs/en/chrome) e [guia de skills](https://code.claude.com/docs/en/skills)

## O que tem aqui

- `SKILL.md` explica o fluxo completo do agente
- `CLAUDE.md` faz o Claude Code seguir o `SKILL.md` se você abrir o Claude Code dentro desta pasta
- `padroes/arte-de-designer.md` é a régua das artes
- `padroes/mascote.md` explica como criar e manter o mascote de uma marca
- `padroes/` tem o resumo do que se repete entre os perfis de referência
- `referencias/perfis/` tem a análise de cada perfil
- `modelos/` tem os modelos de `marca.md`, `historico-posts.md` e `ideias.md`
- `exemplos/` guarda posts aprovados

## Onde ficam os dados da sua marca

Nada da sua marca vai para este repositório. Logo, histórico, ideias e artes ficam em `~/Desktop/<nome-da-marca>/` no seu computador.

- Reels e vídeos de anúncio: `padroes/video-reels.md` e o kit `video/` (voz e trilha pelo ElevenLabs).
