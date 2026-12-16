#!/usr/bin/env node
/* Grava o Reels quadro a quadro.
   Teste rápido (só alguns instantes):  node gravar.js <pasta-do-projeto> --teste 1.5 8 20
   Gravação completa:                   node gravar.js <pasta-do-projeto>
   Retomar só um trecho:                START=900 END=1100 node gravar.js <pasta-do-projeto>
   Saídas: <pasta>/frames/f0000.jpg…, <pasta>/saida/projeto.json e eventos.json, ou <pasta>/teste_<t>.jpg */
const fs=require('fs'),path=require('path');
const puppeteer=require('puppeteer-core');
const dir=path.resolve(process.argv[2]||'.');
const args=process.argv.slice(3);
const chrome=process.env.CHROME||['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','/usr/bin/chromium','C:/Program Files/Google/Chrome/Application/chrome.exe'].find(p=>fs.existsSync(p));
if(!chrome){console.error('Chrome não encontrado. Defina CHROME=/caminho/do/chrome');process.exit(1)}
(async()=>{
 const b=await puppeteer.launch({executablePath:chrome,headless:'new',args:['--no-sandbox','--allow-file-access-from-files','--hide-scrollbars']});
 const pg=await b.newPage();
 pg.on('pageerror',e=>console.log('ERRO NA PÁGINA:',e.message));pg.on('console',m=>{if(m.type()==='error')console.log('CONSOLE:',m.text())});
 await pg.setViewport({width:1080,height:1920,deviceScaleFactor:1});
 await pg.goto('file://'+path.join(dir,'index.html'),{waitUntil:'networkidle0'});await pg.evaluate(()=>document.fonts.ready);
 fs.mkdirSync(path.join(dir,'saida'),{recursive:true});
 const proj=await pg.evaluate(()=>JSON.stringify(PROJETO));fs.writeFileSync(path.join(dir,'saida/projeto.json'),proj);
 fs.writeFileSync(path.join(dir,'saida/eventos.json'),JSON.stringify(await pg.evaluate(()=>EV)));
 const P=JSON.parse(proj),FPS=P.fps||30,N=Math.round(P.duracao*FPS);
 const i=args.indexOf('--teste');
 if(i>=0){for(const x of args.slice(i+1)){await pg.evaluate(t=>render(t),parseFloat(x));await pg.screenshot({path:path.join(dir,'teste_'+x+'.jpg'),type:'jpeg',quality:80})}await b.close();return}
 fs.mkdirSync(path.join(dir,'frames'),{recursive:true});
 const S=parseInt(process.env.START||'0'),E=Math.min(N,parseInt(process.env.END||'99999'));
 for(let k=S;k<E;k++){await pg.evaluate(t=>render(t),k/FPS);await pg.screenshot({path:path.join(dir,'frames','f'+String(k).padStart(4,'0')+'.jpg'),type:'jpeg',quality:92});if(k%150===0)console.log('quadro',k,'de',N)}
 await b.close();console.log('quadros gravados:',E-S,'| total do vídeo:',N);
})();
