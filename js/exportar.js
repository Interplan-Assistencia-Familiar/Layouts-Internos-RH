/* PNG e PDF a partir da arte */
let dl=null;
(async()=>{try{if(window.claude&&window.claude.use)dl=await window.claude.use('downloads')}catch(e){dl=null}})();
const blob=(cv,tipo,q)=>new Promise((ok,erro)=>cv.toBlob(b=>b?ok(b):erro(new Error('sem imagem')),tipo,q));
/* Monta o arquivo PDF: uma imagem, um conteúdo por cima e as caixas de página */
async function montar(cv,caixas,conteudo,recursos=''){
  const j=new Uint8Array(await (await blob(cv,'image/jpeg',.96)).arrayBuffer()),W=cv.width,H=cv.height;
  const enc=new TextEncoder(),partes=[],pos=[];let n=0;
  const add=x=>{const b=typeof x==='string'?enc.encode(x):x;partes.push(b);n+=b.length},obj=(i,t)=>{pos[i]=n;add(`${i} 0 obj\n${t}`)};
  add('%PDF-1.4\n%');add(new Uint8Array([226,227,207,211,10]));
  obj(1,'<</Type/Catalog/Pages 2 0 R>>\nendobj\n');
  obj(2,'<</Type/Pages/Kids[3 0 R]/Count 1>>\nendobj\n');
  obj(3,`<</Type/Page/Parent 2 0 R${caixas}/Resources<</XObject<</I 4 0 R>>${recursos}>>/Contents 5 0 R>>\nendobj\n`);
  obj(4,`<</Type/XObject/Subtype/Image/Width ${W}/Height ${H}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>\nstream\n`);add(j);add('\nendstream\nendobj\n');
  obj(5,`<</Length ${conteudo.length}>>\nstream\n${conteudo}\nendstream\nendobj\n`);
  const x=n;add('xref\n0 6\n0000000000 65535 f \n'+[1,2,3,4,5].map(i=>String(pos[i]).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
  return new Blob(partes,{type:'application/pdf'});
}
const pdf=cv=>{ /* uma página do tamanho da arte; A4 sai em A4 */
  const W=cv.width,H=cv.height,p=Math.max(W,H)===3508?(W>H?[841.89,595.28]:[595.28,841.89]):[W*.75,H*.75];
  return montar(cv,`/MediaBox[0 0 ${p[0]} ${p[1]}]`,`q ${p[0]} 0 0 ${p[1]} 0 0 cm /I Do Q`);
};
/* PDF para a gráfica: A4 com 3 mm de sangria, marcas de corte e de registro, barras de cor e escala
   de cinza, nas mesmas posições do arquivo do Illustrator. As marcas são vetor, na cor de registro. */
function pdfGrafica(cv,sangria,nome){
  const M=33,TW=595.276,TH=841.89,PW=TW+2*M,PH=TH+2*M,B=8.504,e=72/300,c=[],r=v=>v.toFixed(2);
  const X0=M,X1=M+TW,Y0=M,Y1=M+TH,mm=(a,b,x,y)=>`${r(a)} ${r(b)} m ${r(x)} ${r(y)} l S`;
  const bola=(x,y,R)=>{const k=R*.5523;return `${r(x+R)} ${r(y)} m ${r(x+R)} ${r(y+k)} ${r(x+k)} ${r(y+R)} ${r(x)} ${r(y+R)} c ${r(x-k)} ${r(y+R)} ${r(x-R)} ${r(y+k)} ${r(x-R)} ${r(y)} c ${r(x-R)} ${r(y-k)} ${r(x-k)} ${r(y-R)} ${r(x)} ${r(y-R)} c ${r(x+k)} ${r(y-R)} ${r(x+R)} ${r(y-k)} ${r(x+R)} ${r(y)} c`};
  const cor=(v,t='')=>`/Reg cs ${v} scn /Reg CS ${v} SCN ${t}`;
  c.push(`q ${r(X0-B)} ${r(Y0-B)} ${r(TW+2*B)} ${r(TH+2*B)} re W n ${r(cv.width*e)} 0 0 ${r(cv.height*e)} ${r(X0-sangria*e)} ${r(Y0-sangria*e)} cm /I Do Q`);
  /* corte: contorno branco por baixo, para aparecer sobre a arte */
  const corte=[[0,Y0,27,Y0],[0,Y1,27,Y1],[PW-27,Y0,PW,Y0],[PW-27,Y1,PW,Y1],[X0,0,X0,27],[X1,0,X1,27],[X0,PH-27,X0,PH],[X1,PH-27,X1,PH]].map(l=>mm(...l)).join(' ');
  c.push(cor(0,'1.25 w '+corte),cor(1,'.25 w '+corte));
  for(const [x,y] of [[51,PH-13.5],[PW-51,PH-13.5],[51,13.5],[PW-51,13.5],[13.5,PH-51],[13.5,51],[PW-13.5,PH-51],[PW-13.5,51]])
    c.push(cor(1,`.25 w ${bola(x,y,6)} S ${mm(x-9,y,x+9,y)} ${mm(x,y-9,x,y+9)} ${bola(x,y,3)} f`),cor(0,`${mm(x-3,y,x+3,y)} ${mm(x,y-3,x,y+3)}`));
  for(const [x,y] of [[13.5,PH-13.5],[PW-13.5,13.5]]){
    let s='';for(let i=0;i<36;i++){const a=i*Math.PI/18,b=a+Math.PI/36;s+=`${r(x)} ${r(y)} m ${r(x+9*Math.cos(a))} ${r(y+9*Math.sin(a))} l ${r(x+9*Math.cos(b))} ${r(y+9*Math.sin(b))} l f `}
    c.push(cor(1,s));
  }
  const barras=[['1 0 0 0','C'],['0 1 0 0','M'],['0 0 1 0','Y'],['1 1 0 0','CM'],['0 1 1 0','MY'],['1 0 1 0','CY'],['1 1 1 0','CMY'],['0 0 0 1','K']];
  for(const x of [6,PW-21])barras.forEach(([k,t],i)=>{const y=PH/2+44.94-i*15;
    c.push(`${k} k ${r(x)} ${r(y)} 15 15 re f 0 0 0 1 K .25 w ${r(x)} ${r(y)} 15 15 re S`,cor(1,`BT /F 3 Tf ${r(x+7.5-t.length*.9)} ${r(y+6.5)} Td (${t}) Tj ET`))});
  for(let i=0;i<10;i++){const x=PW/2-75+i*15;c.push(cor(((10-i)/10).toFixed(1),`${r(x)} 6 15 15 re f`),cor(1,`.25 w ${r(x)} 6 15 15 re S`))}
  const d=new Date(),z=v=>String(v).padStart(2,'0');
  c.push(cor(1,`BT /F 6 Tf 71 ${r(PH-11.5)} Td (${nome}.pdf   1   ${z(d.getDate())}/${z(d.getMonth()+1)}/${d.getFullYear()}   ${z(d.getHours())}:${z(d.getMinutes())}) Tj ET`));
  const cx=(n,m)=>`/${n}[${r(X0-m)} ${r(Y0-m)} ${r(X1+m)} ${r(Y1+m)}]`;
  return montar(cv,`/MediaBox[0 0 ${r(PW)} ${r(PH)}]${cx('BleedBox',B)}${cx('TrimBox',0)}`,c.join('\n'),
    '/Font<</F<</Type/Font/Subtype/Type1/BaseFont/Courier>>>>/ColorSpace<</Reg[/Separation/All/DeviceCMYK<</FunctionType 2/Domain[0 1]/C0[0 0 0 0]/C1[1 1 1 1]/N 1>>]>>');
}
export async function baixar(cv,ext,nome,sangria=0){ /* devolve o aviso para a tela */
  try{
    const b=ext==='pdf'?await (sangria?pdfGrafica(cv,sangria,nome):pdf(cv)):await blob(cv,'image/png');nome+='.'+ext;
    if(dl){try{await dl.save({filename:nome,data:b});return 'Arte salva'}catch(e){return e&&e.code==='declined'?'Download cancelado':'Não foi possível salvar aqui'}}
    const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=nome;document.body.appendChild(a);a.click();
    setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);return 'Arte baixada';
  }catch(e){console.error(e);return 'Não foi possível gerar o arquivo'}
}
