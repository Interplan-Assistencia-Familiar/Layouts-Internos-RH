/* Aniversariantes do mês · A4 */
import {MARCAS,GRUPO,MESES,DIAS} from '../marcas.js';
import {fonte,largura,duasLinhas,dois,fundo,confetes,baloes,logoTopo,simbolo,T_ANI,T_MES,slug} from '../base.js';

const FMT={
  retrato:{nome:'A4 em pé',W:2480,H:3508,tema:'escuro',cartao:[237,1240,2008,1811]},
  paisagem:{nome:'A4 deitado',W:3508,H:2480,tema:'claro',cartao:[347,550,2814,1565]}
};
const BARRA=327,RAIO=118,IC=168,GAP=62,NOME=108,LH=100,DATA=108,BLOCO=305;
export const diaOk=(d,mes)=>{const n=+d;return Number.isInteger(n)&&n>=1&&n<=DIAS[mes]};

function itens(d){
  return (d.pessoas||[]).filter(p=>p.n.trim()).map(p=>({pet:p.e==='interpet',linhas:duasLinhas(p.n),dia:diaOk(p.d,d.mes)?+p.d:null}))
    .sort((a,b)=>(a.dia??99)-(b.dia??99)).map(p=>({...p,data:p.dia?dois(p.dia)+'.'+dois(d.mes+1):''}));
}
const medir=it=>IC+GAP+Math.max(...it.linhas.map(l=>largura(l,fonte(700,NOME))),largura(it.data||' ',fonte(300,DATA)));
/* Em pé: última linha centralizada. Deitado: última coluna centralizada na altura. */
function distribuir(its,W,H,deitado){
  const n=its.length,ws=its.map(medir);let m=null;
  for(let cols=1;cols<=Math.min(n,deitado?6:4);cols++){
    const rows=Math.ceil(n/cols),pos=[],cw=[];
    if(deitado){
      if(Math.ceil(n/rows)!==cols)continue;
      const cheias=Math.floor(n/rows);
      for(let i=0;i<n;i++)pos.push(i<cheias*rows?[i%cheias,Math.floor(i/cheias)]:[cheias,i-cheias*rows+(rows-(n-cheias*rows))/2]);
    }else for(let i=0;i<n;i++)pos.push([i%cols,Math.floor(i/cols)]);
    for(let c=0;c<cols;c++)cw[c]=Math.max(0,...ws.filter((_,i)=>pos[i][0]===c));
    const total=cw.reduce((a,b)=>a+b,0),gx=cols>1?Math.min(230,Math.max(120,(W-total)/cols)):0,gy=105;
    const tw=total+gx*(cols-1),th=rows*BLOCO+(rows-1)*gy,s=Math.min(n<3?1.25:1.08,W/tw,H/th);
    if(!m||s>m.s+.03)m={s,cols,rows,pos,cw,gx,gy,tw,th};
  }
  if(m.cols>1){const t=m.tw-m.gx*(m.cols-1);m.gx=Math.max(m.gx,Math.min(320,(W/m.s-t)/m.cols));m.tw=t+m.gx*(m.cols-1)}
  const out=its.map((it,i)=>{
    const [c,r]=m.pos[i],sobra=n%m.cols;let x=m.cw.slice(0,c).reduce((a,b)=>a+b+m.gx,0)-m.tw/2;
    if(!deitado&&sobra&&i>=n-sobra&&m.rows>1){
      const us=ws.slice(n-sobra),t=us.reduce((a,b)=>a+b,0)+m.gx*(sobra-1);
      x=us.slice(0,i-(n-sobra)).reduce((a,b)=>a+b+m.gx,0)-t/2;
    }
    return {it,x:x*m.s,y:(r*(BLOCO+m.gy)-m.th/2)*m.s,w:ws[i]*m.s,h:BLOCO*m.s};
  });
  return {s:m.s,out};
}

export default {
  id:'aniversarios',nome:'Aniversários',empresas:GRUPO,formatos:FMT,lista:true,
  padrao:()=>({mes:new Date().getMonth(),frase:'Vocês fazem parte da nossa família,\ne juntos construiremos uma linda história.'}),
  campos:[
    {id:'mes',rotulo:'Mês',tipo:'mes'},
    {id:'pessoas',titulo:'Aniversariantes',tipo:'pessoas'},
    {id:'frase',rotulo:'Frase',dica:'· só no A4 em pé, uma linha por linha',tipo:'area',linhas:2}
  ],
  ajuda:'Escolha a empresa e o mês, preencha os nomes com o dia e baixe a arte. A lista é compartilhada com a equipe de RH: cada empresa e cada mês têm a sua.',
  valida:d=>itens(d).length?'':'Adicione ao menos um aniversariante',
  arquivo:(d,e,f)=>`aniversariantes-${slug(MESES[d.mes])}-${MARCAS[e].arquivo||e}-${f==='paisagem'?'a4-deitado':'a4-em-pe'}`,
  desenhar(g,d,marca,f){
    const F=FMT[f],{W,H,tema}=F,C=MARCAS[marca][tema],deitado=f==='paisagem',avisos=[];
    g.drawImage(fundo(marca,tema,W,H),0,0);
    if(!confetes(g,tema,W))avisos.push('Os confetes não carregaram. Atualize a página antes de baixar.');
    g.save();g.translate(deitado?930:416,deitado?172:640);g.fillStyle=C.ink;g.fill(T_ANI,'evenodd');g.fillStyle=C.mes;g.fill(T_MES,'evenodd');g.restore();
    logoTopo(g,marca,tema,W/2,deitado?2298:500,deitado?(MARCAS[marca].juntas?.8:.76):1);
    g.textBaseline='alphabetic';g.textAlign='center';
    if(!deitado){
      const ls=(d.frase||'').split('\n').map(x=>x.trim()).filter(Boolean).slice(0,2);let t=70;
      if(ls.length){const m=Math.max(...ls.map(l=>largura(l,fonte(300,70))));if(m>1760)t=70*1760/m}
      g.font=fonte(300,t);g.fillStyle=C.ink;ls.forEach((l,i)=>g.fillText(l,W/2,(ls.length<2?1108:1070)+i*80));
    }
    const [x,y,w,h]=F.cartao;
    if(C.cartao){g.beginPath();g.roundRect(x,y,w,h,RAIO);g.fillStyle=C.cartao;g.fill()}
    g.beginPath();g.roundRect(x,y,w,h,RAIO);g.strokeStyle=C.linha;g.lineWidth=5;g.stroke();
    g.beginPath();g.roundRect(x,y,w,BARRA,[RAIO,RAIO,RAIO,0]);g.fillStyle=C.barra;g.fill();
    g.fillStyle=C.barraTxt;g.font=fonte(700,212);g.fillText(MESES[d.mes],W/2,y+BARRA/2+73);

    const reais=itens(d),its=reais.length?reais:[{linhas:['Nome','Sobrenome'],data:'00.'+dois(d.mes+1)}];
    const y0=y+BARRA+(deitado?110:150),y1=y+h-(deitado?110:140),D=distribuir(its,w-2*(deitado?150:170),y1-y0,deitado),cx=x+w/2,cy=(y0+y1)/2;
    g.globalAlpha=reais.length?1:.45;let desce=0;
    for(const o of D.out){
      const ox=cx+o.x,oy=cy+o.y;
      g.save();g.translate(ox,oy);g.scale(D.s,D.s);
      simbolo(g,marca,tema,0,0,o.it.pet);
      g.textAlign='left';g.fillStyle=C.ink;g.font=fonte(700,NOME);
      o.it.linhas.forEach((l,i)=>g.fillText(l,IC+GAP,78+i*LH));
      g.font=fonte(300,DATA);g.fillText(o.it.data,IC+GAP,78+(o.it.linhas.length-1)*LH+125);
      g.restore();
      for(const [bx,by] of [[2097,2288],[1955,2755],[1611,2985]])if(ox+o.w>bx-30&&oy+o.h>by-30)desce=Math.max(desce,oy+o.h+30-by);
    }
    g.globalAlpha=1;
    if(!deitado)baloes(g,W,H,desce); /* descem quando a lista cresce, para nunca cobrir um nome */
    const sem=reais.filter(i=>!i.dia).length;
    if(sem)avisos.push(sem===1?'Uma pessoa está sem dia válido: a data não aparece na arte.':sem+' pessoas estão sem dia válido: a data não aparece na arte.');
    if(D.s<.5)avisos.push('A lista está longa e os nomes ficaram pequenos. Vale dividir em duas artes.');
    return avisos;
  }
};
