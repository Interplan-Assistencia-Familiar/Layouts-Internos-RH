/* Peças comuns a todas as artes: fontes, logos, símbolos, fundos, confetes e balões. */
import {LOGOS,TITULO} from './logos.js';
import {MARCAS} from './marcas.js';

export const LIVVIC='"finalsix","Final Six","Livvic","Montserrat",sans-serif';
/* Letra de assinatura das cartas (WindSong só entra se a Autography não carregar) */
export const LETRA='"Autography","WindSong",cursive';
export const fonte=(peso,t)=>`${peso} ${t}px ${LIVVIC}`;
export const dois=n=>String(n).padStart(2,'0');
export const slug=s=>(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

const med=document.createElement('canvas').getContext('2d');
export function largura(t,f){med.font=f;return med.measureText(t).width}
/* Tamanho em que o trecho ocupa a mesma largura do layout original: vale para a Final Six e para a fonte reserva */
export const porLargura=(texto,peso,alvo)=>100*alvo/largura(texto,fonte(peso,100));
/* Nome em até duas linhas, no ponto mais equilibrado; "da/de/dos" fica com o sobrenome */
export function duasLinhas(nome){
  const p=nome.trim().split(/\s+/);if(p.length<2)return [p[0]];
  const f=fonte(700,100);let m=null;
  for(let i=1;i<p.length;i++){
    if(/^(d[aeo]s?|e)$/i.test(p[i-1]))continue;
    const l=[p.slice(0,i).join(' '),p.slice(i).join(' ')],w=Math.max(...l.map(x=>largura(x,f)));
    if(!m||w<m.w-1)m={w,l};
  }
  return m?m.l:[nome];
}

/* ---------- Logos ---------- */
const P2D={};
for(const k in LOGOS)P2D[k]=LOGOS[k].p.map(p=>({path:new Path2D(p.d),f:p.f,r:p.r}));
export const T_ANI=new Path2D(TITULO.ani),T_MES=new Path2D(TITULO.mes);
export const proporcao=k=>LOGOS[k].vb[3]/LOGOS[k].vb[2];
export function logo(g,k,x,y,w,mapa,so,cor){
  const s=w/LOGOS[k].vb[2];
  g.save();g.translate(x,y);g.scale(s,s);
  P2D[k].forEach((p,i)=>{if(so&&!so.includes(i))return;g.fillStyle=cor||(mapa&&mapa[p.f])||p.f;g.fill(p.path,p.r)});
  g.restore();return LOGOS[k].vb[3]*s;
}
export function svgLogo(k,mapa,so){
  const L=LOGOS[k];
  return `<svg viewBox="0 0 ${L.vb[2]} ${L.vb[3]}" aria-hidden="true">`+L.p.filter((_,i)=>!so||so.includes(i)).map(p=>`<path d="${p.d}" fill="${(mapa&&mapa[p.f])||p.f}" fill-rule="${p.r}"/>`).join('')+'</svg>';
}
/* Logo da empresa (ou os dois, com um fio no meio) centralizado em cx,cy */
export function logoTopo(g,marca,tema,cx,cy,e){
  const B=MARCAS[marca],C=B[tema];
  if(B.juntas){
    const a=560*e,b=450*e,v=62*e,x0=cx-(a+b+2*v)/2;
    logo(g,'interplan',x0,cy-a*proporcao('interplan')/2,a,C.logo);
    g.save();g.fillStyle=C.linha;g.globalAlpha=.55;g.fillRect(x0+a+v-2*e,cy-52*e,4*e,104*e);g.restore();
    logo(g,'interpet',x0+a+2*v,cy-b*proporcao('interpet')/2,b,C.logoPet);
  }else{const w=B.logoW*e;logo(g,marca,cx-w/2,cy-w*proporcao(marca)/2,w,C.logo)}
}
const PET={idx:[0,1,2,3],box:[0,0,404,407]};
/* Símbolo de 168×170 ao lado do nome */
export function simbolo(g,marca,tema,x,y,pet,e=1){
  const B=MARCAS[marca],C=B[tema],sim=pet?PET:B.simbolo;
  g.save();g.translate(x,y);g.scale(e,e);
  if(!sim){ /* folha da Interplan */
    g.strokeStyle=C.contorno;g.lineWidth=5;g.beginPath();g.roundRect(12,20,156,150,[18,14,142,6]);g.stroke();
    g.fillStyle=C.folha;g.beginPath();g.roundRect(0,0,113,113,[108,3,16,3]);g.fill();
  }else{
    const b=sim.box,s=Math.min(168/b[2],170/b[3]),k=pet?'interpet':marca;
    g.translate((168-b[2]*s)/2,(170-b[3]*s)/2);g.scale(s,s);g.translate(-b[0],-b[1]);
    if(sim.corte){g.beginPath();sim.corte.forEach(([a,c],i)=>i?g.lineTo(a,c):g.moveTo(a,c));g.clip()}
    logo(g,k,0,0,LOGOS[k].vb[2],pet?C.iconePet:C.icone,sim.idx);
  }
  g.restore();
}

/* ---------- Imagens ---------- */
const img=n=>{const i=new Image();i.src=new URL('../assets/'+n,import.meta.url).href;return i};
export const IMG={confEscuro:img('confete-retrato.webp'),confClaro:img('confete-paisagem.webp'),baloes:img('baloes.webp'),vagasFeed:img('vagas-feed.jpg'),vagasStory:img('vagas-story.jpg'),carta:img('carta.webp'),tempo:img('tempo.webp'),festa:img('festa.webp'),tecido:img('tecido.webp'),baloesFesta:img('baloes-festa.webp')};
export const tem=i=>i.complete&&i.naturalWidth>0;
export function confetes(g,tema,W){const i=tema==='claro'?IMG.confClaro:IMG.confEscuro;if(tem(i))g.drawImage(i,0,0,W,W*i.naturalHeight/i.naturalWidth);return tem(i)}
export function baloes(g,W,H,desce=0){const i=IMG.baloes;if(!tem(i))return;const h=W*i.naturalHeight/i.naturalWidth;g.drawImage(i,0,H-h+desce,W,h)}

/* ---------- Fundo ---------- */
const sorteio=(s=>()=>(s=(s*16807)%2147483647)/2147483647);
function textura(claro){
  const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d'),d=g.createImageData(512,512),r=sorteio(1234567);
  for(let i=0;i<d.data.length;i+=4){const v=r()>.5?255:0;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=r()*(claro?22:20)}
  g.putImageData(d,0,0);return c;
}
function linhas(g,W,H,cor){ /* formas do símbolo Interplan */
  g.strokeStyle=cor;g.lineWidth=5;
  const u=W/1821,pet=H>W?0:-250,f=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x*u,y*u,w*u,h*u,r.map(v=>v*u));g.stroke()};
  f(-200,-100,660,420,[0,0,90,0]);f(540,-160,560,458,[0,0,110,300]);f(1190,-80,760,400,[0,0,0,0]);
  f(-160,402,620,900,[0,90,90,0]);f(840,672+pet,700,760,[560,90,90,0]);f(1740,560+pet,400,900,[90,0,0,90]);
  f(-200,1500+pet,740,700,[90,540,0,0]);f(460,1890+pet,640,515,[0,0,90,500]);f(836,2510+pet,860,600,[90,90,0,0]);
}
const guardados=new Map();
export function fundo(marca,tema,w0,h0){
  const id=[marca,tema,w0,h0].join();
  if(guardados.has(id))return guardados.get(id);
  const B=MARCAS[marca],C=B[tema],c=document.createElement('canvas');c.width=w0;c.height=h0;
  const g=c.getContext('2d'),W=w0>h0?3508:2480,k=w0/W,H=h0/k;g.scale(k,k);
  if(tema==='escuro'){
    const gr=g.createLinearGradient(0,0,W*.35,H);gr.addColorStop(0,C.bg[0]);gr.addColorStop(1,C.bg[1]);g.fillStyle=gr;g.fillRect(0,0,W,H);
    const b=g.createRadialGradient(-60,H*.5,0,-60,H*.5,W*.62);b.addColorStop(0,C.brilho);b.addColorStop(1,C.brilho.replace(/[\d.]+\)$/,'0)'));g.fillStyle=b;g.fillRect(0,0,W,H);
  }else{g.fillStyle=C.bg;g.fillRect(0,0,W,H)}
  if(B.fundo){
    const m=B.fundo,esc=tema==='claro'?.62:1,w=W*m.w*esc;
    g.globalAlpha=tema==='claro'?.22:.06;
    logo(g,marca,W*m.x,H*(tema==='claro'?.3:m.y),w*LOGOS[marca].vb[2]/(marca==='amax'?1641:B.simbolo.box[2]),null,B.simbolo.idx,'#fff');g.globalAlpha=1;
  }else linhas(g,W,H,tema==='claro'?'rgba(255,255,255,.22)':'rgba(255,255,255,.055)');
  g.fillStyle=g.createPattern(textura(tema==='claro'),'repeat');g.fillRect(0,0,W,H);
  if(tema==='escuro'){ /* fibras de papel */
    const r=sorteio(987654);g.lineCap='round';
    for(let i=0;i<420;i++){const x=r()*W,y=r()*H,a=r()*6.3,l=2+r()*r()*26;g.strokeStyle=`rgba(0,0,0,${.12+r()*.28})`;g.lineWidth=1.5+r()*3.5;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}
  }
  if(guardados.size>4)guardados.delete(guardados.keys().next().value);
  guardados.set(id,c);return c;
}
/* ---------- Texto corrido com *destaque* ----------
   Trechos entre asteriscos saem em negrito, com a tarja da marca atrás. */
export function paragrafos(texto,t,max){
  const f1=fonte(300,t),f2=fonte(700,t),esp=largura(' ',f1),linhas=[];
  texto.trim().split(/\n\s*\n/).forEach((par,ip)=>{
    if(ip)linhas.push([]);
    let forte=false;
    for(const l of par.split('\n')){
      let atual=[],w=0;
      /* pedaços sem espaço no meio ficam juntos: "*seu,* e" não quebra antes da vírgula */
      for(const bruto of l.trim().split(/[ \t]+/)){
        const ps=[];bruto.split('*').forEach((p,i)=>{if(i)forte=!forte;if(p)ps.push({t:p,b:forte,w:largura(p,forte?f2:f1)})});
        if(!ps.length)continue;
        const pw=ps.reduce((a,p)=>a+p.w,0);
        if(atual.length&&w+esp+pw>max){linhas.push(atual);atual=[];w=0}
        if(atual.length)w+=esp;
        for(const p of ps){atual.push({...p,x:w});w+=p.w}
      }
      if(atual.length)linhas.push(atual);
    }
  });
  return linhas;
}
export function escrever(g,linhas,t,lh,x,y,cor,tarja,corTarja){
  g.textAlign='left';g.textBaseline='alphabetic';
  linhas.forEach((l,i)=>{ /* tarjas primeiro, para não cobrir a linha de cima */
    for(let k=0;k<l.length;k++)if(l[k].b){
      let j=k;while(l[j+1]?.b)j++;
      g.fillStyle=tarja;g.fillRect(x+l[k].x-t*.17,y+i*lh-t*.9,l[j].x+l[j].w-l[k].x+t*.25,t*1.16);k=j;
    }
  });
  linhas.forEach((l,i)=>{for(const p of l){g.font=fonte(p.b?700:300,t);g.fillStyle=p.b?corTarja:cor;g.fillText(p.t,x+p.x,y+i*lh)}});
}
/* Nome em letra de assinatura, centralizado e sem passar de max */
export function assinatura(g,texto,x,y,t,max,cor,centro){
  texto=texto.replace(/ /g,'  '); /* espaço dobrado, como no layout */
  g.save();g.textAlign='left';g.textBaseline='alphabetic';g.font=`${t}px ${LETRA}`;
  let m=g.measureText(texto),w=m.actualBoundingBoxRight+m.actualBoundingBoxLeft;const e=Math.min(1,max/w);
  g.translate(centro?x-w*e/2:x,y);g.scale(e,e);g.fillStyle=cor;g.fillText(texto,m.actualBoundingBoxLeft,0);g.restore();
}
/* Brilho suave nas pontas dos títulos */
export function brilho(g,x,y,r){
  g.save();g.translate(x,y);g.scale(.42,1);const q=g.createRadialGradient(0,0,0,0,0,r);
  q.addColorStop(0,'rgba(255,255,255,.6)');q.addColorStop(.3,'rgba(255,255,255,.18)');q.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=q;g.fillRect(-r,-r,2*r,2*r);g.restore();
}
/* Campo que já vem preenchido e acompanha os outros; se a pessoa escrever por cima, vale o dela */
export const automatico=(campo,padrao,chave=()=>'')=>{
  const k=(d,b)=>campo.id+chave(d,b);
  return {...campo,ler:(d,b)=>d.meus?.[k(d,b)]??padrao(d,b),gravar:(d,b,v)=>{d.meus={...d.meus};if(v.trim())d.meus[k(d,b)]=v;else delete d.meus[k(d,b)]}};
};
export async function prontas(){
  const f=t=>document.fonts.load(t,'Açã1').catch(()=>{});
  await Promise.race([new Promise(r=>setTimeout(r,4000)),Promise.all([
    ...['300','700','900'].flatMap(p=>[f(p+' 50px Livvic'),f(p+' 50px finalsix')]),f('500 50px WindSong'),f('50px Autography'),f('800 50px Montserrat'),f('500 30px Heebo'),f('700 30px Heebo'),
    ...Object.values(IMG).map(i=>i.decode().catch(()=>{}))])]);
}
