/* Dia de Festa · 1200×1800 (layout do Jones, dez/2026) */
import {MARCAS,SEPARADAS,SO_INTERPLAN,MESES} from '../marcas.js';
import {fonte,largura,logo,proporcao,slug,IMG,tem,paragrafos,escrever,brilho,automatico,porLargura} from '../base.js';
import {LOGOS} from '../logos.js';
import {FESTA} from '../letreiros.js';

const W=1200,H=1800,FMT={vertical:{nome:'Vertical',W,H}},P=new Path2D(FESTA),MAX=4;
/* aceita 29/6, 2906, 29.06 · 16h30, 16:30, 1630, 16 */
export function dataTxt(v){const m=/^\s*(\d{1,2})\D?(\d{1,2})\s*$/.exec(v||'');return m&&+m[1]>=1&&+m[1]<=31&&+m[2]>=1&&+m[2]<=12?m[1].padStart(2,'0')+'/'+m[2].padStart(2,'0'):''}
export function horaTxt(v){const m=/^\s*(\d{1,2})(?:\s*[h:.]?\s*(\d{2}))?\s*h?\s*$/i.exec(v||'');return m&&+m[1]<24&&+(m[2]||0)<60?m[1].padStart(2,'0')+'h'+(m[2]&&m[2]!=='00'?m[2]:''):''}
const cheias=d=>(d.unidades||[]).filter(u=>u.u.trim()||u.d.trim()||u.h.trim()).slice(0,MAX);

function pano(g,marca){ /* tecido na cor da marca, com o símbolo ao fundo */
  const B=MARCAS[marca],C=B.escuro;
  g.fillStyle=C.bg[0];g.fillRect(0,0,W,H);
  g.globalAlpha=.09;logo(g,marca,W*B.fundo.x,H*.3,W*B.fundo.w*LOGOS[marca].vb[2]/(marca==='amax'?1641:B.simbolo.box[2]),null,B.simbolo.idx,'#fff');g.globalAlpha=1;
  if(tem(IMG.tecido)){g.globalCompositeOperation='multiply';g.drawImage(IMG.tecido,0,0,W,H);g.globalCompositeOperation='source-over'}
  let s=4711;const r=()=>(s=(s*16807)%2147483647)/2147483647; /* confetes soltos, sempre nos mesmos lugares */
  for(let i=0;i<70;i++){g.save();g.translate(r()*W,r()*H);g.rotate(r()*3);g.globalAlpha=.2+r()*.4;g.fillStyle=r()>.5?'#D9B55B':'#A98534';g.fillRect(0,0,3+r()*5,10+r()*22);g.restore()}
}
export default {
  id:'festinhas',nome:'Festinhas',empresas:SEPARADAS,nomes:SO_INTERPLAN,formatos:FMT,
  padrao:()=>({mes:new Date().getMonth(),unidades:[{u:'',d:'',h:''}]}),
  campos:[
    {id:'mes',rotulo:'Mês',tipo:'mes'},
    {id:'unidades',titulo:'Unidades e horários',tipo:'unidades',max:MAX},
    automatico({id:'texto',rotulo:'Texto',dica:'· *entre asteriscos* fica em destaque; {mês} vira o mês escolhido; apague tudo para voltar ao padrão',tipo:'area',linhas:6},
      ()=>'O *mês de {mês}* está sendo gigante, assim como os colaboradores que fazem aniversário neste mês. Vamos celebrar com os aniversariantes do mês? *Se\u00a0liga\u00a0nos horários das nossas celebrações:*')
  ],
  ajuda:'Escolha o mês e preencha a data e o horário de cada unidade. Cabem até quatro; a arte se ajusta sozinha.',
  valida:d=>{const c=cheias(d);return !c.length?'Preencha ao menos uma unidade':c.every(u=>u.u.trim()&&dataTxt(u.d)&&horaTxt(u.h))?'':'Confira a unidade, a data e o horário de cada linha'},
  arquivo:(d,e)=>`dia-de-festa-${slug(MESES[d.mes])}-${e}`,
  desenhar(g,d,marca){
    const I=marca==='interplan',B=MARCAS[marca],C=B.escuro,avisos=[];
    if(I&&tem(IMG.festa))g.drawImage(IMG.festa,0,0,W,H);else if(I){g.fillStyle='#003d14';g.fillRect(0,0,W,H)}else pano(g,marca);
    brilho(g,640,275,60);brilho(g,425,455,60);
    g.fillStyle='#fff';g.fill(P,'evenodd');
    const tarja=I?'#86C400':C.barra,tTxt=I?'#fff':C.barraTxt;
    const texto=this.campos[2].ler(d,marca).replace(/\{m[eê]s\}/gi,MESES[d.mes]);let t=porLargura('os colaboradores que fazem aniversário neste',300,852),ls;const r=45/t;
    for(;;){ls=paragrafos(texto,t,929);if(ls.length*t*r<=212||t<=28)break;t--}
    if(ls.length*t*r>212)avisos.push('O texto está longo e encosta nos horários. Encurte alguns trechos.');
    escrever(g,ls,t,t*r,135,595,'#fff',tarja,tTxt);

    const reais=cheias(d),us=reais.length?reais:[{u:'',d:'',h:''}],n=us.length,x=135,w=930,e=n>3?.755:1,bh=219*e,topo=61*e,vao=(n>3?24:38),alt=n*bh+(n-1)*vao;
    let y=848+(733-alt)/(n===1?3:2);
    us.forEach((u,i)=>{
      const yy=y+i*(bh+vao),cx=W/2;
      g.fillStyle=I?'rgba(0,98,45,.94)':C.bg[0];g.fillRect(x,yy,w,bh);
      if(!I){g.fillStyle='rgba(255,255,255,.08)';g.fillRect(x,yy,w,bh)}
      if(I){const q=g.createLinearGradient(x,0,x+w,0);q.addColorStop(0,'#7DBE00');q.addColorStop(.5,'#8CCB00');q.addColorStop(1,'#73B900');g.fillStyle=q}else g.fillStyle=C.barra;
      g.fillRect(x,yy,w,topo);
      g.textAlign='center';g.textBaseline='alphabetic';
      const un='UNIDADE - '+(u.u.trim()||'nome da unidade');let s=porLargura('UNIDADE - Pres. Prudente',900,575)*e;while(largura(un,fonte(900,s))>w-60&&s>20)s--;
      g.globalAlpha=u.u.trim()?1:.5;g.fillStyle=I?'#006B31':C.barraTxt;g.font=fonte(900,s);g.fillText(un,cx,yy+topo/2+s*.33);
      const dt=dataTxt(u.d),hr=horaTxt(u.h),a=dt||'00/00',b=hr||'00h00',f=fonte(900,porLargura('29/06',900,352)*e);
      const wa=largura(a,f),wb=largura(b,f),gap=34*e,tot=wa+wb+2*gap+15*e,x0=cx-tot/2,by=yy+topo+(bh-topo)/2+41*e;
      g.textAlign='left';g.fillStyle='#fff';g.font=f;
      g.globalAlpha=dt?1:.4;g.fillText(a,x0,by);g.globalAlpha=hr?1:.4;g.fillText(b,x0+wa+2*gap+15*e,by);
      g.globalAlpha=1;g.fillRect(x0+wa+gap,by-87*e,15*e,107*e);
    });
    if(tem(IMG.baloesFesta))g.drawImage(IMG.baloesFesta,0,0,W,H);else avisos.push('Os balões não carregaram. Atualize a página antes de baixar.');
    const lw=I?328:B.logoW*.5;logo(g,marca,W/2-lw/2,1671-lw*proporcao(marca)/2,lw,C.logo);
    return avisos;
  }
};
