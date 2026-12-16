/* Motor de Reels em HTML. Lê window.PROJETO (projeto.js) e expõe render(t) para o gravador.
   Tudo é função do tempo t (segundos): o mesmo t sempre gera o mesmo quadro. */
(function(){
const P=window.PROJETO,M=P.marca||{},FPS=P.fps||30;
const $=id=>document.getElementById(id);
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const p=(t,d,u)=>clamp((t-d)/u);
const oc=x=>1-Math.pow(1-x,3);
const eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const ob=x=>{const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const root=document.documentElement.style;
['preto','creme','cor','destaque'].forEach(k=>{if(M[k])root.setProperty('--'+k,M[k])});
if(M.fonteTitulo)root.setProperty('--f-titulo',`'${M.fonteTitulo}',sans-serif`);
if(M.fonteSerif)root.setProperty('--f-serif',`'${M.fonteSerif}',serif`);
if(M.fonteMao)root.setProperty('--f-mao',`'${M.fonteMao}',cursive`);
const COR=k=>({preto:'var(--preto)',creme:'var(--creme)',cor:'var(--cor)',destaque:'var(--destaque)',branco:'#fff'}[k]||k);

/* ---------- tempos das palavras (a partir das falas) ---------- */
const WORDS=P.falas.map(f=>{
 const ws=f.texto.trim().split(/\s+/);
 const segs=(f.seg&&f.seg.length)?f.seg:[[0,f.dur||ws.length*.38]];
 const Ts=segs.reduce((a,s)=>a+s[1]-s[0],0);
 const wt=ws.map(w=>w.replace(/[.,:;?!…"]/g,'').length+1.2),W=wt.reduce((a,b)=>a+b,0);
 const find=cs=>{let r=cs;for(const s of segs){const d=s[1]-s[0];if(r<=d+1e-9)return[s[0]+r,s];r-=d}const s=segs[segs.length-1];return[s[1],s]};
 let c=0;
 return ws.map((w,i)=>{const a=Ts*c/W;c+=wt[i];const b=Ts*c/W;const[ta,s]=find(a+1e-6);const[tb]=find(b);return{w,t0:f.inicio+ta,t1:f.inicio+Math.min(tb,s[1])}});
});
window.WORDS=WORDS;
/* gatilho: número = segundos desde o começo da cena; "f2.7" = palavra 7 da fala 2; "f2.7-0.1" = com ajuste */
function T(spec,base){
 if(typeof spec==='number')return base+spec;
 const m=/^f(\d+)\.(\d+)([+-][\d.]+)?$/.exec(spec);if(!m)throw new Error('em inválido: '+spec);
 return WORDS[+m[1]][+m[2]].t0+(m[3]?parseFloat(m[3]):0);
}

/* ---------- animações ---------- */
function fadeUp(el,t,d,dur=.5,dy=50){const q=oc(p(t,d,dur));el.style.opacity=q;el.style.transform=`translateY(${(1-q)*dy}px)`}
function pop(el,t,d,dur=.5,rot=0){const q=ob(p(t,d,dur));el.style.opacity=p(t,d,.1);el.style.transform=`scale(${.3+.7*q}) rotate(${(1-q)*rot}deg)`}
function slam(el,t,d,dur=.35,rot=-3){const q=oc(p(t,d,dur));el.style.opacity=p(t,d,.06);el.style.transform=`rotate(${rot}deg) scale(${2.6-1.6*q})`}
function drop(el,t,d,rot=0){const q=ob(p(t,d,.55));el.style.opacity=p(t,d,.08);el.style.transform=`translateY(${(1-q)*-500}px) rotate(${(1-q)*rot}deg)`}
function punch(t,t0,amt=.06,dec=7){const q=t-t0;return q<0?0:amt*Math.exp(-q*dec)*Math.cos(q*18)}
function shake(t,t0,amt=14,dur=.5){const q=t-t0;if(q<0||q>dur)return[0,0];const k=1-q/dur;return[Math.sin(q*95)*amt*k,Math.cos(q*83)*amt*k]}
function mkBurst(el,n,cols){for(let i=0;i<n;i++){const d=document.createElement('div');const s=10+rnd(i+3)*18;d.style.cssText=`position:absolute;width:${s}px;height:${s*(rnd(i+9)>.5?1:.45)}px;background:${cols[i%cols.length]};border-radius:${rnd(i+5)>.5?'50%':'3px'};opacity:0;left:0;top:0`;d.__a=rnd(i)*Math.PI*2;d.__v=380+rnd(i+1)*620;d.__r=(rnd(i+2)-.5)*720;el.appendChild(d)}}
function burst(el,t,t0){const q=t-t0;[...el.children].forEach(d=>{if(q<0||q>1.5){d.style.opacity=0;return}const r=1-Math.pow(1-clamp(q/1.2),3);d.style.opacity=clamp(1-q/1.4);d.style.transform=`translate(${Math.cos(d.__a)*d.__v*r}px,${Math.sin(d.__a)*d.__v*r+q*q*420}px) rotate(${d.__r*q}deg)`})}

/* ---------- constrói as cenas ---------- */
const EV=[];const ev=(n,t,v=1)=>EV.push([n,+t.toFixed(3),v]);
const DEF={texto:'subir',selo:'slam',cartao:'esq',pilula:'pop',imagem:'pop',celular:'celular',botao:'botao'};
const stage=$('stage');
const cenas=P.cenas.map((c,ci)=>{
 const el=document.createElement('div');el.className='sc fundo-'+(c.fundo||'preto');el.id='cena'+ci;
 let bg=null;
 if(c.imagemFundo){bg=document.createElement('img');bg.className='bgimg';bg.src=c.imagemFundo;el.appendChild(bg)}
 el.insertAdjacentHTML('beforeend','<div class="dots"></div>');
 if(c.logo!==false){
  const claro=(c.fundo||'preto')!=='creme'&&(c.fundo||'preto')!=='destaque';const src=claro?M.logoClaro:M.logoEscuro;
  el.insertAdjacentHTML('beforeend',src?`<img class="logo" src="${src}">`:`<div class="logotxt">${M.nome||''}</div>`);
 }
 const itens=(c.itens||[]).map(it=>{
  const e=document.createElement('div');const anim=it.anim||DEF[it.tipo]||'subir';const o={it,el:e,anim,t:T(it.em||0,c.ini)};
  switch(it.tipo){
   case 'texto':e.className='a '+(it.fonte||'');e.style.cssText=`top:${it.y}px;font-size:${it.tam||90}px;font-weight:${it.peso||900};opacity:0;`+(it.cor?`color:${COR(it.cor)};`:'')+(it.sombra?'text-shadow:0 4px 24px rgba(0,0,0,.85);':'');e.innerHTML=it.html;break;
   case 'selo':e.className='stamp';e.style.top=it.y+'px';e.innerHTML=`<span style="background:${COR(it.cor||'cor')};${it.corTexto?'color:'+COR(it.corTexto):''}">${it.texto}</span>`;break;
   case 'cartao':e.className='card';e.style.top=it.y+'px';e.innerHTML=`<div class="num">${it.num||''}</div><div class="tx"><b>${it.titulo}</b>${it.sub?`<i>${it.sub}</i>`:''}</div>`;break;
   case 'pilula':e.className='pill';e.style.cssText=`left:${it.x}px;top:${it.y}px;`+(it.cor?`background:${COR(it.cor)};`:'');e.textContent=it.texto;break;
   case 'imagem':e.className='img';e.style.cssText=`left:${it.x}px;top:${it.y}px;width:${it.w}px;height:${it.h}px;border-radius:${it.raio??24}px;`;e.innerHTML='';e.style.backgroundImage=`url(${it.src})`;e.style.backgroundSize='cover';e.style.backgroundPosition='center';break;
   case 'botao':e.className='btn';e.style.top=it.y+'px';e.innerHTML=`<span>${it.texto}</span>`;{const b=document.createElement('div');b.style.cssText=`position:absolute;left:540px;top:${it.y+60}px`;mkBurst(b,40,[COR('destaque'),'#fff',COR('preto'),COR('cor')]);o.burst=b;}break;
   case 'celular':{const w=it.w||520,h=it.h||760,col=it.colunas||3;e.className='phone';e.style.cssText=`left:${(1080-w)/2}px;top:${it.y}px;width:${w}px;height:${h}px`;
    e.innerHTML=`<div class="hd">${it.titulo||''}</div><div class="g" style="grid-template-columns:repeat(${col},1fr)">${(it.imagens||[]).map(s=>`<img src="${s}">`).join('')}</div>`;o.imgs=[...e.querySelectorAll('.g img')];break}
  }
  el.appendChild(e);if(o.burst)el.appendChild(o.burst);
  /* sons automáticos (som:false desliga; som:'nome' troca o primeiro) */
  if(it.som!==false){const s1=typeof it.som==='string'?it.som:null;
   if(anim==='pop'||anim==='cair'||anim==='esq')ev(s1||'pop',o.t-.03,.9);
   else if(anim==='slam'){ev(s1||'thud',o.t-.03,1.1);ev('pop',o.t,.7)}
   else if(anim==='botao'){ev('pop',o.t-.03,1);ev('ding',o.t+.04,1)}
   else if(anim==='celular'){(it.imagens||[]).forEach((_,i)=>ev('pop',o.t+.25+i*(it.passo||.2),.8))}
   else if(s1)ev(s1,o.t,.9);
  }
  return o;
 });
 stage.appendChild(el);
 return{c,el,bg,itens};
});
/* transições */
const TRS=P.cenas.slice(1).map((c,i)=>{const t=c.transicao||{};const tipos=['iris','slide','up'];
 const cor=t.cor?COR(t.cor):({preto:'var(--preto)',creme:'var(--creme)',cor:'var(--cor)',destaque:'var(--destaque)'}[c.fundo||'preto']);
 return{b:c.ini,type:t.tipo||tipos[i%3],c:cor,o:t.origem||'50% 50%'}});
TRS.forEach(x=>ev('whoosh',x.b-.32,1));
/* legenda */
const CH=[];WORDS.forEach(ws=>{let cur=[];ws.forEach((w,i)=>{cur.push(w);if(/[.,:;?!]$/.test(w.w)||cur.length>=4||i===ws.length-1){CH.push(cur);cur=[]}})});
CH.forEach((c,i)=>{c.t0=c[0].t0;c.end=i+1<CH.length?Math.min(CH[i+1][0].t0,c[c.length-1].t1+.45):c[c.length-1].t1+.4});
let capIdx=-2;const cap=$('cap');const L=P.legenda||{};cap.style.top=(L.y||1400)+'px';if(L.tam)cap.style.fontSize=L.tam+'px';
/* mascote no canto (opcional) */
const MS=P.mascote;const mz=$('mascote');
if(MS){const tam=MS.tam||180;mz.style.cssText+=`left:${MS.x??810}px;top:${MS.y??128}px;width:${tam}px;height:${tam}px`;mz.innerHTML=MS.imagens.map(s=>`<img src="${s}">`).join('')}

window.EV=EV;
window.render=function(t){
 for(const C of cenas){
  const c=C.c,vis=t>=c.ini&&t<c.fim+.001;C.el.style.opacity=vis?1:0;
  if(!vis){C.el.style.transform='';continue}
  const lt=t-c.ini,dur=c.fim-c.ini;let pu=0,sh=[0,0];
  if(C.bg){C.bg.style.opacity=(c.opacidadeFundo??.5)*oc(p(lt,0,1));C.bg.style.transform=`scale(${1.2-.12*oc(p(lt,0,1))+.04*lt/6})`}
  for(const o of C.itens){const it=o.it,e=o.el,d=o.t;
   switch(o.anim){
    case 'subir':fadeUp(e,t,d,.5,50);break;
    case 'pop':pop(e,t,d,.5,it.rot||0);break;
    case 'slam':slam(e,t,d,.35,it.rot??-3);pu+=punch(t,d,.04,7);const s=shake(t,d,12,.4);sh=[sh[0]+s[0],sh[1]+s[1]];break;
    case 'cair':drop(e,t,d,it.rot||0);break;
    case 'esq':{const q=ob(p(t,d-.35,.55));e.style.opacity=p(t,d-.35,.1);e.style.transform=`translateX(${(1-q)*-900}px) rotate(${(1-q)*-4}deg)`;break}
    case 'botao':{const q=ob(p(t,d-.05,.55));e.style.opacity=p(t,d-.05,.08);const pl=t>d+.6?1+.035*Math.sin((t-d)*7):1;e.style.transform=`scale(${(.3+.7*q)*pl})`;burst(o.burst,t,d);pu+=punch(t,d,.03,7);break}
    case 'celular':{const q=ob(p(t,d-.4,.7));e.style.opacity=p(t,d-.4,.1);e.style.transform=`translateY(${(1-q)*400}px) rotate(${(1-q)*6}deg)`;
      o.imgs.forEach((im,i)=>{const dd=d+.25+i*(it.passo||.2);const k=ob(p(t,dd,.4));im.style.opacity=p(t,dd,.08);im.style.transform=`scale(${.4+.6*k})`});break}
   }
   if(it.punch)pu+=punch(t,d,.03,7);
  }
  C.el.style.transform=`translate(${sh[0]}px,${sh[1]}px) scale(${1+.07*(lt/dur)+pu})`;
  /* mascote */
  if(MS){const pose=c.pose;if(pose==null||pose<0)mz.style.opacity=0;else{
   const qz=ob(p(lt,.15,.5));let talk=0;for(const Lw of WORDS)for(const w of Lw)if(t>=w.t0&&t<w.t0+.22)talk=Math.max(talk,Math.sin((t-w.t0)/.22*Math.PI));
   mz.style.opacity=p(lt,.12,.08);mz.style.transform=`translateY(${Math.sin(t*3.2)*6}px) rotate(${Math.sin(t*2.2)*3}deg) scale(${(.2+.8*qz)*(1+.07*talk)})`;
   [...mz.children].forEach((im,i)=>im.style.opacity=i===pose?1:0)}}
 }
 const tr=$('tr');tr.style.opacity=0;
 for(const x of TRS){const a=x.b-.32;if(t>=a&&t<x.b){const q=eio(clamp((t-a)/.32));tr.style.opacity=1;tr.style.background=x.c;tr.style.transform='';tr.style.clipPath='none';tr.style.left='0';tr.style.right='0';
  if(x.type==='iris')tr.style.clipPath=`circle(${q*1700}px at ${x.o})`;
  else if(x.type==='slide'){tr.style.transform=`translateX(${(1-q)*1300}px) skewX(-12deg)`;tr.style.left='-80px';tr.style.right='-80px'}
  else tr.style.transform=`translateY(${(1-q)*2100}px)`}}
 if(L.ligada!==false){let ci=-1;for(let i=0;i<CH.length;i++)if(t>=CH[i].t0-.04&&t<CH[i].end)ci=i;
  if(ci<0){cap.style.opacity=0;capIdx=-1}else{
   if(ci!==capIdx){cap.innerHTML='<div class="chip">'+CH[ci].map((w,j)=>`<span id="cw${j}">${w.w}</span>`).join(' ')+'</div>';capIdx=ci}
   cap.style.opacity=1;const ch=CH[ci],qin=ob(p(t,ch.t0-.04,.25));cap.style.transform=`translateY(${(1-qin)*40}px) scale(${.85+.15*qin})`;
   ch.forEach((w,j)=>{const e=$('cw'+j);if(e)e.className=(t>=w.t0&&t<w.t1+.02)?'on':''})}}
 const f=Math.floor(t*24);$('grain').style.backgroundPosition=`${(f*53)%256}px ${(f*97)%256}px`;
};
})();
