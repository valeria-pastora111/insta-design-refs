/* PROJETO DO REELS. Copie a pasta "motor" para <marca>/reels/<data-tema>/fonte/ e edite só este arquivo.
   Gatilhos "em": número = segundos desde o começo da cena | "f2.7" = palavra 7 da fala 2 (conta a partir de 0) | "f2.7-0.1" = com ajuste.
   Zona segura: nada importante nos últimos ~350 px (legenda do Reels) nem na lateral direita (botões). */
window.PROJETO = {
  fps: 30,
  duracao: 18,                       // segundos (Reels de anúncio: no máximo 45)
  marca: {
    nome: 'Sua Marca',               // aparece como logo de texto se não houver logo em imagem
    preto: '#0B0B0C', creme: '#FAF6F1', cor: '#E5157F', destaque: '#FFC83D',   // paleta de marca.md
    logoClaro: '',                   // PNG da logo para fundo escuro, ex.: 'assets/logo-branco.png'
    logoEscuro: '',                  // PNG da logo para fundo claro, ex.: 'assets/logo-preto.png'
    fonteTitulo: 'Outfit', fonteSerif: 'Instrument Serif', fonteMao: 'Caveat'
  },
  // mascote: { imagens: ['assets/pose-0.png','assets/pose-1.png'], tam: 180, x: 810, y: 128 },   // opcional (círculo no canto)
  legenda: { y: 1400 },              // legenda palavra a palavra; { ligada:false } desliga
  // Uma fala por cena ou por bloco de ideia. "audio" = arquivo do ElevenLabs; "dur" e "seg" vêm do tempos.js.
  falas: [
    { texto: 'Seu perfil está parado? Enquanto isso, o cliente escolhe quem aparece.', inicio: 0.3, audio: 'audio/fala-0.mp3', dur: 5.2 },
    { texto: 'A gente cria, você aprova, a gente publica.', inicio: 6.0, audio: 'audio/fala-1.mp3', dur: 4.0 },
    { texto: 'Chama no WhatsApp.', inicio: 12.0, audio: 'audio/fala-2.mp3', dur: 2.2 }
  ],
  cenas: [
    { ini: 0, fim: 5.8, fundo: 'preto', itens: [
      { tipo: 'texto', y: 420, tam: 100, html: 'SEU PERFIL', em: 'f0.0-0.03', anim: 'slam', rot: -2 },
      { tipo: 'texto', y: 540, tam: 100, html: 'ESTÁ <span class="serif pk" style="font-size:128px">parado?</span>', em: 'f0.2-0.03', anim: 'slam', rot: 2 },
      { tipo: 'texto', y: 1000, tam: 104, fonte: 'hand', cor: 'destaque', html: 'o cliente escolhe quem aparece', em: 'f0.8', anim: 'pop', rot: -4 }
    ]},
    { ini: 5.8, fim: 11.5, fundo: 'creme', itens: [
      { tipo: 'cartao', num: '1', titulo: 'Criamos', sub: 'os posts do seu setor', y: 520, em: 'f1.0' },
      { tipo: 'cartao', num: '2', titulo: 'Você aprova', sub: 'antes de publicar', y: 780, em: 'f1.2' },
      { tipo: 'cartao', num: '3', titulo: 'Publicamos', sub: 'no ritmo combinado', y: 1040, em: 'f1.5' }
    ]},
    { ini: 11.5, fim: 18, fundo: 'cor', itens: [
      { tipo: 'texto', y: 560, tam: 130, html: 'DIAGNÓSTICO', em: 0.6, anim: 'slam', rot: -3 },
      { tipo: 'selo', texto: 'GRÁTIS', y: 800, cor: 'preto', em: 1.1 },
      { tipo: 'botao', texto: 'Chama no WhatsApp', y: 1100, em: 'f2.1' }
    ]}
  ]
};
