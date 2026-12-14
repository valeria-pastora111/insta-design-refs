---
name: insta-design-refs
description: Guia de design e copy para posts de Instagram do João, baseado em perfis de referência. Use quando ele pedir texto, copy, legenda, carrossel, paleta, layout ou briefing visual de post para Instagram.
---

# Skill — Referências de design para Instagram

Essa skill é o "gosto" do João documentado. Antes de criar qualquer post, o Claude lê as referências daqui e usa elas como régua pra texto, copy, cores, tipografia, layout e elementos visuais.

## Como usar

1. Leia `padroes/` primeiro. É o resumo do que se repete entre os perfis que o João curte (é o que mais importa).
2. Se o pedido citar um perfil específico ("faz no estilo do @fulano"), abra `referencias/perfis/<perfil>.md`.
3. Monte o post seguindo a ordem abaixo e entregue tudo pronto pra usar.

## O que entregar em todo post

- **Formato**: feed único, carrossel (quantos slides) ou Reels
- **Copy de cada slide/tela**: texto exato, curto, no tom definido em `padroes/copy-e-tom.md`
- **Legenda**: com gancho na primeira linha e CTA no final
- **Direção visual**: paleta (HEX), fontes, layout de cada slide, elementos gráficos
- **Referência usada**: qual perfil ou padrão inspirou e por quê

## Regras

- Português do Brasil, linguagem humana e direta, sem cara de texto de IA
- Não copiar post de ninguém. A referência é de estilo, não de conteúdo
- Se `padroes/` ainda estiver vazio ou fraco, avise e use os perfis individuais
- Quando o João aprovar ou corrigir algo, sugira atualizar `padroes/` com o aprendizado

## Estrutura do repositório

```
SKILL.md                     ← este arquivo
referencias/
  _modelo-perfil.md          ← modelo pra analisar um perfil novo
  perfis/                    ← um arquivo por perfil de referência
padroes/
  cores.md                   ← paletas que se repetem
  tipografia.md              ← fontes, pesos, hierarquia
  layouts.md                 ← grids, estruturas de carrossel, capas
  copy-e-tom.md              ← ganchos, estrutura de texto, CTAs
  elementos-visuais.md       ← ícones, fotos, texturas, setas, selos
exemplos/                    ← posts criados e aprovados pelo João
```
