/* Carta de aniversário e carta de tempo de casa · A4 (layouts do Jones, dez/2026) */
import {MARCAS,GRUPO} from '../marcas.js';
import {fonte,largura,fundo,confetes,logo,proporcao,slug,IMG,tem,paragrafos,escrever,assinatura,porLargura,brilho,automatico} from '../base.js';
import {FELIZ,EQUIPE} from '../letreiros.js';

/* SG = sangria em px (3 mm a 300 dpi). Os fundos passam dela; na tela ela fica de fora, no PDF da gráfica ela entra. */
const W=2480,H=3508,SG=36,FMT={a4:{nome:'A4 em pé',W,H,sangria:SG,medida:'PDF para gráfica: A4 (210×297 mm), sangria de 3 mm e marcas de corte'}};
const P_FELIZ=new Path2D(FELIZ),P_EQUIPE=new Path2D(EQUIPE);
const VERDE='#69C52F';
/* Interplan e Interpet dividem o mesmo verde; o logo e a assinatura seguem a empresa da pessoa */
const casa=(d,b)=>MARCAS[b].juntas?(d.e==='interpet'?'interpet':'interplan'):b;
const NOME={interplan:'Interplan',interpet:'Interpet',amax:'Amax',dearo:'Clínica Dearo',amoreterno:'Amor Eterno'};
const familias=b=>b==='interplan'||b==='amoreterno';

const campoNome={id:'nome',rotulo:'Nome',tipo:'texto',exemplo:'Como deve aparecer na carta',sugestoes:true};
const campoEmpresa={id:'e',rotulo:'Empresa da pessoa',tipo:'empresa',se:(d,b)=>!!MARCAS[b].juntas};
const comuns=[
  automatico({id:'fecho',rotulo:'Despedida',tipo:'texto'},()=>'Um abraço,'),
  automatico({id:'assina',rotulo:'Assinatura',tipo:'texto'},(d,b)=>'Equipe '+NOME[casa(d,b)],casa)
];
const DICA='· *entre asteriscos* fica em destaque; apague tudo para voltar ao padrão';

/* ---------- Tempo de casa por extenso ---------- */
const ORD=['','primeiro','segundo','terceiro','quarto','quinto','sexto','sétimo','oitavo','nono'],DEZ=['','décimo','vigésimo','trigésimo','quadragésimo','quinquagésimo'];
const NUM=['','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','quatorze','quinze','dezesseis','dezessete','dezoito','dezenove','vinte'];
const anosDe=d=>{const n=+d.anos;return Number.isInteger(n)&&n>=1&&n<=59?n:0};
const ordinal=n=>[DEZ[Math.floor(n/10)],ORD[n%10]].filter(Boolean).join(' ');
const porExtenso=n=>(NUM[n]||n)+(n===1?' ano':' anos');

function base(g,d,marca,q){
  const B=MARCAS[marca],C=B.escuro,I=marca==='interplan';
  const w=W+2*SG,h=H+2*SG;
  g.save();g.translate(-SG,-SG);
  if(I&&tem(IMG[q]))g.drawImage(IMG[q],0,0,w,h);
  else{g.drawImage(fundo(marca,'escuro',w,h),0,0,w,h);if(q==='tempo'){g.fillStyle='rgba(0,0,0,.36)';g.fillRect(0,0,w,h)}else confetes(g,'escuro',w)}
  g.restore();
  return {tarja:I?VERDE:C.barra,txt:I?'#fff':C.barraTxt,nome:I?VERDE:C.mes};
}
function corpo(g,d,marca,mod,c,{x,y,t,lh,max,fecho,folga}){
  const avisos=[],val=id=>mod.campos.find(k=>k.id===id).ler(d,marca),B=MARCAS[marca];
  const texto=val('texto').replaceAll('{tempo}',porExtenso(anosDe(d)||1)),r=lh/t,fim=2790;let ls;
  for(;;){ls=paragrafos(texto,t,max);if(y+(ls.length-1)*t*r+folga<=fim||t<=46)break;t--}
  if(y+(ls.length-1)*t*r+folga>fim)avisos.push('O texto está longo demais para uma página. Encurte alguns trechos.');
  escrever(g,ls,t,t*r,x,y,'#fff',c.tarja,c.txt);
  const f=Math.max(fecho,Math.min(fim,y+(ls.length-1)*t*r+folga)),a=val('assina').trim();
  g.textAlign='left';g.fillStyle='#fff';g.font=fonte(900,porLargura('Um abraço,',900,436));g.fillText(val('fecho').trim(),x-4,f);
  if(a==='Equipe Interplan'){g.save();g.translate(x-436,f-2686);g.fill(P_EQUIPE,'evenodd');g.restore()}
  else assinatura(g,a,x,f+160,180,1500,'#fff');
  const k=casa(d,marca),lw=k==='interplan'?602:k==='interpet'?560:B.logoW*.86;
  logo(g,k,W/2-lw/2,3220-lw*proporcao(k)/2,lw,k==='interpet'?B.escuro.logoPet:B.escuro.logo);
  return avisos;
}

export const carta={
  id:'carta',nome:'Carta aniversariante',empresas:GRUPO,formatos:FMT,soPdf:true,usaLista:true,
  padrao:()=>({nome:'',e:'interplan'}),
  campos:[campoNome,campoEmpresa,
    automatico({id:'texto',rotulo:'Texto',dica:DICA,tipo:'area',linhas:11},(d,b)=>`*Hoje o dia é seu,* e a gente não podia deixar passar em branco. Desejamos muita saúde, paz e alegria para você e para toda a sua família. Que não falte motivo para sorrir nesse novo ano de vida.

Queremos também agradecer pelo seu trabalho. ${familias(b)?'Cuidar das famílias nas horas mais difíceis não é uma tarefa simples, e cada pessoa aqui dentro faz parte disso.':'Cada pessoa aqui dentro faz parte do que construímos juntos.'} O que você faz todos os dias tem muito valor para nós e para quem a gente atende.

Obrigado por estar ao nosso lado.
Aproveite bastante o seu dia, você merece!`,(d,b)=>familias(b)?'':'-outras'),...comuns],
  ajuda:'Digite o nome e baixe a carta em PDF, pronta para a gráfica, com sangria e marcas de corte. Ao começar a digitar, aparecem os nomes das listas de aniversariantes deste mês e do próximo.',
  valida:d=>d.nome.trim()?'':'Preencha o nome',
  arquivo:d=>'carta-aniversario-'+slug(d.nome),
  desenhar(g,d,marca){
    const c=base(g,d,marca,'carta'),nome=(d.nome.trim()||'Nome da pessoa')+',';
    brilho(g,440,850,140);brilho(g,2046,850,140);
    g.fillStyle='#fff';g.fill(P_FELIZ,'evenodd');
    assinatura(g,nome,W/2,752,228,1640,c.nome,true);
    return corpo(g,d,marca,this,c,{x:436,y:1238,t:porLargura('passar em branco. Desejamos muita',300,1356),lh:90,max:1600,fecho:2686,folga:188});
  }
};

export const tempo={
  id:'tempo',nome:'Tempo de casa',empresas:GRUPO,formatos:FMT,soPdf:true,
  padrao:()=>({nome:'',e:'interplan',anos:'1'}),
  campos:[campoNome,campoEmpresa,{id:'anos',rotulo:'Anos de casa',tipo:'numero',exemplo:'1'},
    automatico({id:'texto',rotulo:'Texto',dica:DICA+'; {tempo} vira “um ano”, “dois anos”…',tipo:'area',linhas:11},(d,b)=>`*Hoje celebramos um marco muito especial,* e a gente não podia deixar passar em branco. Há exatamente {tempo} você começou a fazer parte da nossa história, e desejamos que essa caminhada siga cheia de conquistas, aprendizado e motivos para se orgulhar.

Queremos aproveitar para agradecer pelo seu trabalho e dedicação. ${familias(b)?'Cuidar das famílias nas horas mais difíceis não é uma tarefa simples, e cada pessoa aqui dentro faz parte disso.':'Cada pessoa aqui dentro faz parte do que construímos juntos.'} O que você faz todos os dias tem muito valor para nós e para quem a gente atende.

Obrigado por estar ao nosso lado e por construir essa trajetória com a gente. ${anosDe(d)>1?'Que venham muitos outros anos juntos!':'Que seja apenas o começo de muitos anos juntos!'}`,(d,b)=>(familias(b)?'':'-outras')+(anosDe(d)>1?'-mais':'')),...comuns],
  ajuda:'Digite o nome e os anos de casa e baixe o PDF, pronto para a gráfica, com sangria e marcas de corte. O título e o texto mudam sozinhos: primeiro ano, segundo ano, décimo ano…',
  valida:d=>!d.nome.trim()?'Preencha o nome':!anosDe(d)?'Preencha os anos de casa, de 1 a 59':'',
  arquivo:d=>`carta-tempo-de-casa-${slug(d.nome)}-${anosDe(d)}-${anosDe(d)>1?'anos':'ano'}`,
  desenhar(g,d,marca){
    const c=base(g,d,marca,'tempo'),nome=(d.nome.trim()||'Nome da pessoa')+',',l2=ordinal(anosDe(d)||1)+' ano de casa!';
    let t=porLargura('primeiro ano de casa!',900,1686);const e=138/t;while(largura(l2,fonte(900,t))>1760)t-=2;
    const w1=largura('parabéns pelo seu',fonte(900,t)),w2=largura(l2,fonte(900,t)),cx=1276;
    brilho(g,cx-w1/2+6,820,140);brilho(g,cx+w2/2-6,916,140);
    g.textAlign='center';g.fillStyle='#fff';g.font=fonte(900,t);g.fillText('parabéns pelo seu',cx,850);g.fillText(l2,cx,850+t*e);
    assinatura(g,nome,W/2,652,242,1860,c.nome,true);
    return corpo(g,d,marca,this,c,{x:382,y:1228,t:porLargura('valor para nós e para quem a gente atende.',300,1352),lh:75,max:1722,fecho:2596,folga:240});
  }
};
