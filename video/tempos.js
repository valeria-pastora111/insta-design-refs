#!/usr/bin/env node
/* Mede as pausas de uma fala (áudio do ElevenLabs) para sincronizar a legenda palavra a palavra.
   Uso: node tempos.js fala-1.wav   ->  imprime {"dur":5.8,"seg":[[0.1,2.9],[3.2,5.7]]}
   Cole "dur" e "seg" na fala correspondente do projeto.js. */
const {spawnSync}=require('child_process');
const f=process.argv[2];if(!f){console.error('uso: node tempos.js arquivo.wav');process.exit(1)}
const pr=spawnSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',f]);const dur=parseFloat(pr.stdout.toString());
const sd=spawnSync('ffmpeg',['-i',f,'-af','silencedetect=noise=-34dB:d=0.09','-f','null','-'],{encoding:'utf8'}).stderr;
const ini=[...sd.matchAll(/silence_start: ([\d.]+)/g)].map(m=>+m[1]),fim=[...sd.matchAll(/silence_end: ([\d.]+)/g)].map(m=>+m[1]);
let seg=[],cur=0;
for(let i=0;i<ini.length;i++){if(ini[i]-cur>0.05)seg.push([+cur.toFixed(2),+ini[i].toFixed(2)]);cur=fim[i]??dur}
if(dur-cur>0.05)seg.push([+cur.toFixed(2),+dur.toFixed(2)]);
console.log(JSON.stringify({dur:+dur.toFixed(2),seg}));
