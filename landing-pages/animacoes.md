# Animações e efeitos

Animação serve para guiar o olho e dar sensação de qualidade, não para enfeitar. Regra de ouro: **poucas animações, todas suaves e consistentes**. Se a pessoa nota a animação mais do que o conteúdo, passou do ponto.

## Princípios
- **Duração**: microinteração de 150 a 250ms, entrada de elemento de 500 a 800ms, transição grande de até 1.2s.
- **Curva**: nunca `linear` em movimento. Use `cubic-bezier(0.16, 1, 0.3, 1)` (sai rápido e freia suave) ou, no GSAP, `power3.out` / `expo.out`.
- **Distância curta**: entrada de baixo para cima com 20 a 40px e opacidade de 0 a 1. Nada de voar da tela toda.
- **Escalonar (stagger)**: itens de uma lista entram com 60 a 100ms de diferença.
- **Uma vez só**: o elemento anima ao entrar na tela e fica. Não repete toda vez que sobe e desce.
- **Só `transform` e `opacity`** (rodam liso). Evite animar `width`, `height`, `top`, `left` e `box-shadow` pesado.
- **Acessibilidade**: sempre respeite `prefers-reduced-motion`.

## Bibliotecas (por CDN, sem instalar nada)
- **GSAP + ScrollTrigger**: animações ligadas à rolagem, timelines, texto. Hoje é gratuito, incluindo os plugins (SplitText, ScrollSmoother, MorphSVG).
- **Lenis**: rolagem suave e macia (combina com o GSAP).
- **CSS puro**: hover, transições e `@keyframes` simples. Prefira CSS quando ele resolver.

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1/dist/lenis.min.js"></script>
```

## Receitas

### Base: respeitar quem não quer movimento
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }
}
```
```js
const semMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
```

### Rolagem suave (Lenis + GSAP)
```js
if (!semMovimento) {
  const lenis = new Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
```

### Entrada ao rolar (o efeito mais usado)
Coloque `data-reveal` em qualquer elemento.
```js
gsap.registerPlugin(ScrollTrigger);
gsap.utils.toArray('[data-reveal]').forEach(el => {
  gsap.from(el, { y: 32, opacity: 0, duration: 0.8, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
});
// lista com stagger
gsap.utils.toArray('[data-stagger]').forEach(grupo => {
  gsap.from(grupo.children, { y: 24, opacity: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out',
    scrollTrigger: { trigger: grupo, start: 'top 85%', once: true } });
});
```

### Título do hero entrando palavra por palavra
```js
const h1 = document.querySelector('.hero h1');
h1.innerHTML = h1.textContent.split(' ').map(p => `<span class="palavra"><span>${p}</span></span>`).join(' ');
gsap.from('.hero .palavra > span', { yPercent: 110, duration: 0.9, stagger: 0.06, ease: 'expo.out', delay: 0.1 });
```
```css
.palavra { display: inline-block; overflow: hidden; vertical-align: top; }
.palavra > span { display: inline-block; }
```

### Contador de números
```js
document.querySelectorAll('[data-contar]').forEach(el => {
  const fim = +el.dataset.contar; const obj = { v: 0 };
  gsap.to(obj, { v: fim, duration: 1.6, ease: 'power2.out',
    scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    onUpdate: () => el.textContent = Math.round(obj.v).toLocaleString('pt-BR') });
});
```

### Parallax leve em imagem
```js
gsap.utils.toArray('[data-parallax]').forEach(el => {
  gsap.to(el, { yPercent: -(el.dataset.parallax || 15), ease: 'none',
    scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
});
```

### Seção fixa com passos (pin)
Bom para "como funciona": a seção trava, o conteúdo troca e depois libera.
```js
const passos = gsap.utils.toArray('.passo');
const tl = gsap.timeline({ scrollTrigger: { trigger: '.como-funciona', start: 'top top', end: `+=${passos.length * 100}%`, pin: true, scrub: 1 } });
passos.forEach((p, i) => { if (i) tl.from(p, { opacity: 0, y: 40 }).to(passos[i - 1], { opacity: 0, y: -40 }, '<'); });
```

### Rolagem horizontal dentro da página
```js
const trilho = document.querySelector('.trilho');
gsap.to(trilho, { x: () => -(trilho.scrollWidth - innerWidth), ease: 'none',
  scrollTrigger: { trigger: '.horizontal', pin: true, scrub: 1, end: () => '+=' + trilho.scrollWidth, invalidateOnRefresh: true } });
```

### Linha SVG que se desenha ao rolar
```js
const caminho = document.querySelector('.linha path'); const tam = caminho.getTotalLength();
gsap.set(caminho, { strokeDasharray: tam, strokeDashoffset: tam });
gsap.to(caminho, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.linha', start: 'top 70%', end: 'bottom 30%', scrub: true } });
```

### Botão magnético (segue um pouco o mouse)
```js
document.querySelectorAll('[data-magnetico]').forEach(b => {
  b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect();
    gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.25, duration: 0.3 }); });
  b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' }));
});
```

### Brilho que segue o mouse no card (estilo Skale)
```css
.card { position: relative; overflow: hidden; background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.08); border-radius: 20px; backdrop-filter: blur(12px); }
.card::before { content: ''; position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity .3s;
  background: radial-gradient(400px circle at var(--x) var(--y), rgb(95 227 176 / .15), transparent 40%); }
.card:hover::before { opacity: 1; }
```
```js
document.querySelectorAll('.card').forEach(c => c.addEventListener('mousemove', e => {
  const r = c.getBoundingClientRect(); c.style.setProperty('--x', `${e.clientX - r.left}px`); c.style.setProperty('--y', `${e.clientY - r.top}px`);
}));
```

### Card que inclina em 3D no hover
```js
document.querySelectorAll('[data-tilt]').forEach(c => {
  c.addEventListener('mousemove', e => { const r = c.getBoundingClientRect();
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -8, ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
    gsap.to(c, { rotateX: rx, rotateY: ry, transformPerspective: 800, duration: 0.4 }); });
  c.addEventListener('mouseleave', () => gsap.to(c, { rotateX: 0, rotateY: 0, duration: 0.6 }));
});
```

### Faixa infinita de logos ou frases (marquee, só CSS)
```css
.marquee { overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); }
.marquee__trilho { display: flex; gap: 48px; width: max-content; animation: rolar 30s linear infinite; }
.marquee:hover .marquee__trilho { animation-play-state: paused; }
@keyframes rolar { to { transform: translateX(-50%); } }
```
Duplique os itens dentro do trilho para o loop não ter emenda.

### Microinterações de botão (CSS)
```css
.btn { transition: transform .2s cubic-bezier(.16,1,.3,1), box-shadow .2s; }
.btn:hover { transform: translateY(-2px); box-shadow: 0 10px 30px -10px var(--destaque); }
.btn:active { transform: translateY(0) scale(.98); }
```

### Fundo com grão e gradiente em malha
```css
.fundo { background: radial-gradient(at 20% 10%, var(--destaque-20) 0, transparent 50%), radial-gradient(at 80% 60%, var(--apoio-20) 0, transparent 50%), var(--fundo); }
.grao::after { content: ''; position: fixed; inset: 0; pointer-events: none; opacity: .06;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.8'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
```

## Quanto usar
Numa landing page de conversão, a dose certa costuma ser esta:
- rolagem suave + entrada ao rolar em tudo (base)
- 1 efeito de destaque no hero (título palavra por palavra ou imagem com parallax)
- 1 seção "momento uau" (pin com passos, rolagem horizontal ou linha que se desenha)
- microinterações em botões e cards
- contador nos números de prova

No celular, desligue os efeitos de mouse (magnético, tilt, brilho) e simplifique o pin se ele travar. Teste a rolagem no celular de verdade antes de entregar.
