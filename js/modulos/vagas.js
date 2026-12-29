/* Vagas de emprego · LinkedIn (arte do gerador de vagas original) */
import {LOGOS} from '../logos.js';
import {logo,slug,IMG} from '../base.js';

const EMAIL_GRUPO='trabalheconosco@interplanonline.com.br';
const BRANDS={
  interplan:{nome:'Interplan',kick:'Vem para a Interplan!',email:EMAIL_GRUPO,img:true,
    c:{kick:'#00C532',title:'#fff',head:'#00C532',bullet:'#00C532',body:'#fff',rule:'rgba(255,255,255,.18)',panel:'rgba(0,32,16,.30)',stroke:'rgba(255,255,255,.12)',label:'#fff',pill:'#fff',pillTxt:'#006431',ico:'#006431',icoFg:'#fff',chip:'rgba(255,255,255,.14)',chipTxt:'#fff'}},
  interpet:{nome:'Interpet',kick:'Vem para a Interpet!',email:EMAIL_GRUPO,bg:['#6A4F8C','#3A2952'],logoW:330,
    map:{'#a78dc1':'#ffffff','#e0daed':'rgba(255,255,255,.3)'},mark:{idx:[0,1,2,3],bw:400,bh:407,w:.95,x:.38,y:.40},
    c:{kick:'#E0DAED',title:'#fff',head:'#D2C0EA',bullet:'#D2C0EA',body:'#fff',rule:'rgba(255,255,255,.18)',panel:'rgba(25,12,45,.30)',stroke:'rgba(255,255,255,.12)',label:'#fff',pill:'#fff',pillTxt:'#5B4478',ico:'#7E62A3',icoFg:'#fff',chip:'rgba(255,255,255,.14)',chipTxt:'#fff'}},
  amax:{nome:'Amax',kick:'Vem para a Amax!',email:EMAIL_GRUPO,bg:['#3E5F19','#1E320B'],logoW:272,
    map:{},mark:{idx:[0],bw:1641,bh:510,w:1.45,x:-.25,y:.66},
    c:{kick:'#F07F1A',title:'#fff',head:'#F28B2E',bullet:'#89BE30',body:'#fff',rule:'rgba(255,255,255,.18)',panel:'rgba(10,22,0,.32)',stroke:'rgba(255,255,255,.12)',label:'#fff',pill:'#fff',pillTxt:'#2F4A12',ico:'#F07F1A',icoFg:'#fff',chip:'rgba(255,255,255,.14)',chipTxt:'#fff'}},
  dearo:{nome:'Clínica Dearo',kick:'Vem para a Clínica Dearo!',email:EMAIL_GRUPO,bg:['#C62F30','#861B1C'],logoW:400,
    map:{'#c12c2d':'#ffffff','#616160':'rgba(255,255,255,.82)'},mark:{idx:[38,39],bw:415,bh:332,w:1,x:.4,y:.38},
    c:{kick:'#FFD6D1',title:'#fff',head:'#FFD6D1',bullet:'#FFD6D1',body:'#fff',rule:'rgba(255,255,255,.2)',panel:'rgba(70,0,0,.22)',stroke:'rgba(255,255,255,.14)',label:'#fff',pill:'#fff',pillTxt:'#A82526',ico:'#C12C2D',icoFg:'#fff',chip:'rgba(255,255,255,.16)',chipTxt:'#fff'}},
  amoreterno:{nome:'Amor Eterno',kick:'Vem para a Amor Eterno!',email:EMAIL_GRUPO,bg:['#1D3578','#0A1738'],logoW:430,
    map:{'#4f93ec':'#ffffff','#1a2f6b':'#ffffff'},mark:{idx:[0],bw:415,bh:324,w:1.05,x:.3,y:.42},
    c:{kick:'#8FBDF8',title:'#fff',head:'#8FBDF8',bullet:'#8FBDF8',body:'#fff',rule:'rgba(255,255,255,.18)',panel:'rgba(4,10,30,.32)',stroke:'rgba(255,255,255,.12)',label:'#fff',pill:'#fff',pillTxt:'#1A2F6B',ico:'#4F93EC',icoFg:'#fff',chip:'rgba(255,255,255,.14)',chipTxt:'#fff'}},
  neutro:{nome:'Neutro',kick:'Oportunidade de emprego',email:'seuempregoemprudente@gmail.com',bg:['#FFFFFF','#F6F6F4'],neutro:true,
    c:{kick:'#111111',title:'#111111',head:'#111111',bullet:'#111111',body:'#1E1E1E',rule:'rgba(0,0,0,.14)',panel:'rgba(0,0,0,.035)',stroke:'rgba(0,0,0,.09)',label:'#333333',pill:'#111111',pillTxt:'#ffffff',ico:'#ffffff',icoFg:'#111111',chip:'rgba(0,0,0,.06)',chipTxt:'#111111'}}
};
const EX={
  cargo:'Analista de RH – SR',local:'',
  resp:['Conduzir processos de Recrutamento e Seleção end-to-end','Governança de Clima Organizacional','Entrevistas de Desligamento','Avaliações de período de experiência e de desempenho','Planejar e executar ações de Endomarketing e Engajamento','Atuar como parceiro dos colaboradores e gestores','Apoiar projetos e iniciativas estratégicas de RH','Gestão de KPIs de RH'].join('\n'),
  req:['Ensino Superior Completo em Recursos Humanos, Psicologia, Administração ou áreas correlatas','Pós-graduação na área será um diferencial','5 anos de experiência na área de RH'].join('\n'),
  ben:''
};
/* Medidas de cada formato (px reais da arte) */
const FMT={
  feed:{nome:'Feed LinkedIn',W:1080,H:1350,logoY:95,gapLogo:65,topNeutro:130,kick:50,title:72,chip:26,body:29,head:27,pad:46,side:64,foot:84,footLabel:28,email:31,bottom:78},
  story:{nome:'Story',W:1080,H:1920,logoY:95,gapLogo:133,topNeutro:250,kick:60,title:86,chip:31,body:35,head:32,pad:56,side:64,foot:100,footLabel:33,email:36,bottom:230}
};
let ctx,D;
const emailDe=(d,b)=>BRANDS[b].neutro?BRANDS[b].email:((d.emails||{})[b]??BRANDS[b].email).trim()||BRANDS[b].email;

/* ---------- Fundos ---------- */
function grao(claro){
  const c=document.createElement('canvas');c.width=c.height=220;const g=c.getContext('2d'),d=g.createImageData(220,220);
  let s=1234567;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;i<d.data.length;i+=4){const v=claro?0:255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=rnd()*(claro?16:22)}
  g.putImageData(d,0,0);return c;
}
const cache={};
function fundo(key,f){
  const id=key+f;if(cache[id])return cache[id];
  const b=BRANDS[key],{W,H}=FMT[f];
  if(b.img){const i=f==='feed'?IMG.vagasFeed:IMG.vagasStory;return i}
  const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,W*.35,H);gr.addColorStop(0,b.bg[0]);gr.addColorStop(1,b.bg[1]);
  g.fillStyle=gr;g.fillRect(0,0,W,H);
  if(b.mark){
    const m=b.mark,w=W*m.w;g.globalAlpha=.07;
    logo(g,key,W*m.x,H*m.y,w*LOGOS[key].vb[2]/m.bw,null,m.idx,'#ffffff');
    g.globalAlpha=1;
  }
  if(b.neutro){ /* linhas finas, no espírito do fundo Interplan */
    g.strokeStyle='rgba(0,0,0,.05)';g.lineWidth=3;
    const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.stroke()};
    rr(-80,H*.28,W*.36,H*.3,90);rr(W*.27,-60,W*.5,H*.36,110);rr(W*.83,H*.24,W*.3,H*.48,90);rr(W*.25,H*.56,W*.5,H*.5,110);
  }
  g.fillStyle=g.createPattern(grao(!!b.neutro),'repeat');g.fillRect(0,0,W,H);
  return cache[id]=c;
}


/* ---------- Desenho ---------- */
const lines=t=>t.split('\n').map(s=>s.replace(/^\s*[•\-–*·]\s*/,'').replace(/[;.]\s*$/,'').trim()).filter(Boolean);
const font=(w,s,f)=>`${w} ${s}px ${f==='m'?'Montserrat':'Heebo'}, sans-serif`;
function wrap(text,maxW){
  const words=text.split(/\s+/);const out=[];let cur='';
  for(const w of words){const t=cur?cur+' '+w:w;if(ctx.measureText(t).width<=maxW||!cur)cur=t;else{out.push(cur);cur=w}}
  if(cur)out.push(cur);return out;
}
function rr(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
function sections(){
  const v=k=>D[k]||'';
  return [['Responsabilidades',lines(v('resp'))],['Requisitos',lines(v('req'))],['Benefícios',lines(v('ben'))]].filter(s=>s[1].length);
}
function body(F,C,s,x,y,w,dry){
  const secs=sections();let cy=y;
  const bs=F.body*s,hs=F.head*s,lh=bs*1.34,ind=bs*1.05,gapItem=bs*.36,gapSec=bs*1.25;
  secs.forEach(([name,items],i)=>{
    if(i)cy+=gapSec;
    ctx.font=font(800,hs,'m');const label=name.toUpperCase();
    if(!dry){
      ctx.fillStyle=C.head;ctx.textAlign='left';ctx.fillText(label,x,cy+hs*.82);
      const lw=ctx.measureText(label).width+hs*.6;ctx.fillStyle=C.rule;ctx.fillRect(x+lw,cy+hs*.45,w-lw,2);
    }
    cy+=hs+bs*.62;ctx.font=font(500,bs,'h');
    items.forEach((it,j)=>{
      if(j)cy+=gapItem;const ls=wrap(it,w-ind);
      if(!dry){
        ctx.fillStyle=C.bullet;ctx.beginPath();ctx.arc(x+bs*.28,cy+lh*.5,bs*.19,0,Math.PI*2);ctx.fill();
        ctx.fillStyle=C.body;ls.forEach((l,k)=>ctx.fillText(l,x+ind,cy+lh*k+lh*.5+bs*.36));
      }
      cy+=lh*ls.length;
    });
  });
  return cy-y;
}
function envelope(cx,cy,r,C){
  ctx.fillStyle=C.ico;ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fill();
  const w=r*1.02,h=r*.72;ctx.strokeStyle=C.icoFg;ctx.lineWidth=Math.max(2.5,r*.09);ctx.lineJoin='round';
  rr(cx-w/2,cy-h/2,w,h,r*.1);ctx.stroke();
  ctx.beginPath();ctx.moveTo(cx-w/2+2,cy-h/2+3);ctx.lineTo(cx,cy+h*.08);ctx.lineTo(cx+w/2-2,cy-h/2+3);ctx.stroke();
}
function desenhar(g,d,brand,fmt){
  ctx=g;D=d;const avisos=[];
  const F=FMT[fmt],{W,H}=F,B=BRANDS[brand],C=B.c;
  const bg=fundo(brand,fmt);
  if(bg&&(bg.width||bg.naturalWidth))ctx.drawImage(bg,0,0,W,H);else{ctx.fillStyle='#106134';ctx.fillRect(0,0,W,H)}
  ctx.textAlign='center';ctx.textBaseline='alphabetic';

  /* Logo + chamada */
  let y;
  if(B.img)y=157+F.gapLogo;
  else if(B.neutro)y=F.topNeutro;
  else{const h=logo(ctx,brand,W/2-B.logoW/2,F.logoY,B.logoW,B.map);y=F.logoY+h+F.gapLogo}
  ctx.textAlign='center';
  let ks=F.kick;const kt=B.kick.toUpperCase();
  do{ctx.font=font(800,ks,'m')}while(ctx.measureText(kt).width>W-2*F.side&&(ks-=2)>24);
  ctx.fillStyle=C.kick;ctx.fillText(kt,W/2,y+ks*.8);
  y+=ks*1.35;

  const cargo=D.cargo.trim()||'Nome da vaga';
  let ts=F.title,tl;
  for(;ts>F.title*.6;ts-=2){ctx.font=font(800,ts,'m');tl=wrap(cargo,W-2*F.side-20);if(tl.length<=2)break}
  ctx.fillStyle=C.title;tl.forEach((l,i)=>ctx.fillText(l,W/2,y+ts*.82+i*ts*1.08));
  y+=ts*1.08*tl.length+ts*.08;

  const loc=D.local.trim();
  if(loc){
    ctx.font=font(500,F.chip,'h');
    const tw=ctx.measureText(loc).width,ph=F.chip*1.9,pw=Math.min(tw+F.chip*1.8,W-2*F.side);
    y+=F.chip*.5;rr(W/2-pw/2,y,pw,ph,ph/2);ctx.fillStyle=C.chip;ctx.fill();
    ctx.fillStyle=C.chipTxt;ctx.fillText(loc,W/2,y+ph/2+F.chip*.36);y+=ph;
  }
  y+=F.kick*.7;

  /* Rodapé: e-mail */
  const pillH=F.foot,pillY=H-F.bottom-pillH;
  const em=emailDe(D,brand),ir=pillH*.36;let es=F.email,ew,pw;
  do{ctx.font=font(700,es,'h');ew=ctx.measureText(em).width;pw=ew+ir*2+pillH*.95}while(pw>W-2*F.side&&(es-=1)>16);
  const px=W/2-pw/2;
  rr(px,pillY,pw,pillH,pillH/2);ctx.fillStyle=C.pill;ctx.fill();
  envelope(px+pillH*.2+ir,pillY+pillH/2,ir,C);
  ctx.fillStyle=C.pillTxt;ctx.textAlign='left';
  ctx.fillText(em,px+pillH*.2+ir*2+pillH*.24,pillY+pillH/2+es*.36);
  ctx.textAlign='center';ctx.font=font(500,F.footLabel,'h');ctx.fillStyle=C.label;
  const labelY=pillY-F.footLabel*.75;ctx.fillText('Envie seu currículo para:',W/2,labelY);

  /* Painel com as listas, com ajuste automático */
  const a0=y,a1=labelY-F.footLabel*1.6,inner=W-2*F.side-2*F.pad,avail=a1-a0-2*F.pad;
  let s=1,h=body(F,C,s,0,0,inner,true);
  while(h>avail&&s>.62){s-=.02;h=body(F,C,s,0,0,inner,true)}
  if(h>avail)avisos.push('O texto está longo demais para este formato e ficou pequeno. Encurte alguns itens ou use o formato Story.');
  if(h>0){
    const ph=Math.min(h,avail)+2*F.pad,py=a0+Math.max(0,(a1-a0-ph)/2);
    rr(F.side,py,W-2*F.side,ph,34);ctx.fillStyle=C.panel;ctx.fill();ctx.strokeStyle=C.stroke;ctx.lineWidth=2;ctx.stroke();
    ctx.save();rr(F.side,py,W-2*F.side,ph,34);ctx.clip();body(F,C,s,F.side+F.pad,py+F.pad,inner,false);ctx.restore();
  }
  return avisos;
}


function legenda(d,b){
  D=d;const B=BRANDS[b],cargo=d.cargo.trim()||'[nome da vaga]',loc=d.local.trim();
  let t=(B.neutro?'Oportunidade de emprego!':B.kick)+`\n\nEstamos com vaga aberta para ${cargo}${loc?' ('+loc+')':''}.\n`;
  for(const [n,items] of sections())t+=`\n${n}:\n`+items.map(i=>'• '+i).join('\n')+'\n';
  return t+`\nInteressou? Envie seu currículo para ${emailDe(d,b)} com o nome da vaga no assunto.\n\n#Vagas #Oportunidade #Emprego`+(B.neutro?' #PresidentePrudente':' #'+B.nome.replace(/\s|í/g,m=>m==='í'?'i':''));
}
export default {
  id:'vagas',nome:'Vagas',empresas:['interplan','interpet','amax','dearo','amoreterno','neutro'],nomes:Object.fromEntries(Object.entries(BRANDS).map(([k,b])=>[k,b.neutro?'Sem marca (fundo branco)':b.nome])),formatos:FMT,
  padrao:()=>({...EX,emails:{}}),vazio:()=>({cargo:'',local:'',resp:'',req:'',ben:''}),
  campos:[
    {id:'cargo',rotulo:'Nome da vaga',tipo:'texto',exemplo:'Ex.: Analista de RH – SR'},
    {id:'local',rotulo:'Local / modalidade',dica:'(opcional)',tipo:'texto',exemplo:'Ex.: Presidente Prudente/SP · Presencial'},
    {id:'email',rotulo:'E-mail para currículos',dica:'· vale só para a empresa escolhida',tipo:'texto',
      ler:(d,b)=>(d.emails||{})[b]??BRANDS[b].email,gravar:(d,b,v)=>{d.emails={...d.emails,[b]:v}},se:(d,b)=>!BRANDS[b].neutro},
    {id:'resp',rotulo:'Responsabilidades',dica:'· uma por linha',tipo:'area',linhas:7},
    {id:'req',rotulo:'Requisitos',dica:'· um por linha',tipo:'area',linhas:5},
    {id:'ben',rotulo:'Benefícios',dica:'(opcional) · some da arte se ficar vazio',tipo:'area',linhas:3},
    {id:'legenda',tipo:'legenda',texto:legenda}
  ],
  ajuda:'Preencha a vaga e baixe a arte para o LinkedIn. O texto do post sai pronto, com os mesmos dados. A opção “Sem marca” usa sempre o e-mail seuempregoemprudente@gmail.com.',
  valida:d=>d.cargo.trim()?'':'Preencha o nome da vaga',
  arquivo:(d,b,f)=>`vaga-${slug(d.cargo)}-${b}-${f==='feed'?'linkedin-1080x1350':'story-1080x1920'}`,
  desenhar
};
