/* Monta o formulário a partir dos campos que cada arte declara. */
import {MESES,DIAS,MARCAS} from './marcas.js';
import {diaOk} from './modulos/aniversarios.js';
import {dataTxt,horaTxt} from './modulos/festinhas.js';
import {svgLogo} from './base.js';

const el=(tag,props={},...filhos)=>{const e=document.createElement(tag);for(const k in props)k in e?e[k]=props[k]:e.setAttribute(k,props[k]);e.append(...filhos);return e};
const X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const FOLHA='<svg viewBox="0 0 170 172" aria-hidden="true"><path d="M30 22H154a12 12 0 0 1 12 12V48A120 120 0 0 1 46 168H16V36a14 14 0 0 1 14-14Z" fill="none" stroke="currentColor" stroke-width="10"/><path d="M113 0V99a14 14 0 0 1-14 14H0A113 113 0 0 1 113 0Z" fill="currentColor"/></svg>';
const PET=svgLogo('interpet',{'#a78dc1':'currentColor','#e0daed':'currentColor'},[0,1,2,3]).replace(/viewBox="[^"]+"/,'viewBox="0 0 404 407"').replace('<path','<path opacity=".45"');
const EMP={interplan:['Interplan',FOLHA],interpet:['Interpet',PET]};

function lerLista(t,mesAtual){
  const ok=[];let fora=0;
  for(const bruto of t.split('\n')){
    let l=bruto.trim();if(!l)continue;
    const e=/\binterpet\b/i.test(l)?'interpet':'interplan';l=l.replace(/[(\[]?\binterp(?:et|lan)\b[)\]]?/ig,' ');
    const iso=l.match(/\b\d{4}-(\d{1,2})-(\d{1,2})\b/),br=!iso&&l.match(/\b(\d{1,2})\s*[\/.\-]\s*(\d{1,2})(?:\s*[\/.\-]\s*\d{2,4})?\b/),so=!iso&&!br&&l.match(/\b(\d{1,2})\b/),m=iso||br||so;
    const dia=iso?+iso[2]:m?+m[1]:'',mes=iso?+iso[1]:br?+br[2]:null;
    if(mes&&mes!==mesAtual+1){fora++;continue}
    const n=(m?l.replace(m[0],' '):l).replace(/[\t;,|]+/g,' ').replace(/\s+/g,' ').replace(/^[\s•*\-–:]+|[\s\-–:]+$/g,'');
    if(n)ok.push({n:n.slice(0,80),d:dia===''?'':String(dia),e});
  }
  return {ok:ok.sort((a,b)=>(+a.d||99)-(+b.d||99)),fora};
}

function pessoas(d,marca,mudou,toast){
  const J=MARCAS[marca].juntas,caixa=el('div',{className:'lista'+(J?' juntas':'')}),linhas=el('div'),vazio=el('p',{className:'vazio',textContent:'Ninguém nesta lista ainda. Cada empresa e cada mês têm a sua.'});
  const cab=el('div',{className:'cabeca'},el('span',{textContent:'Nome'}),...(J?[el('span',{textContent:'Empresa'})]:[]),el('span',{textContent:'Dia'}),el('span'));cab.setAttribute('aria-hidden','true');
  const pinta=foco=>{
    vazio.hidden=d.pessoas.length>0;
    linhas.replaceChildren(...d.pessoas.map((p,i)=>{
      const n=el('input',{type:'text',className:'nome',maxLength:80,autocomplete:'off',placeholder:'Nome e sobrenome',ariaLabel:`Nome da pessoa ${i+1}`,value:p.n});
      const dia=el('input',{type:'text',className:'dia',inputMode:'numeric',maxLength:2,autocomplete:'off',placeholder:'00',ariaLabel:`Dia da pessoa ${i+1}`,value:p.d});
      const b=el('button',{type:'button',className:'tirar',ariaLabel:`Remover pessoa ${i+1}`,innerHTML:X}),linha=el('div',{className:'pessoa'},n);
      if(J){
        const q=el('div',{className:'qual',role:'group',ariaLabel:`Empresa da pessoa ${i+1}`}),bs=J.map(k=>el('button',{type:'button',title:EMP[k][0],ariaLabel:EMP[k][0],innerHTML:EMP[k][1]}));
        const marcaE=()=>bs.forEach((x,j)=>x.setAttribute('aria-pressed',J[j]===(p.e||'interplan')));marcaE();
        bs.forEach((x,j)=>x.onclick=()=>{p.e=J[j];marcaE();mudou()});q.append(...bs);linha.append(q);
      }
      linha.append(dia,b);
      const valida=()=>dia.setAttribute('aria-invalid',!!dia.value&&!diaOk(dia.value,d.mes));valida();
      n.oninput=()=>{p.n=n.value;mudou()};
      dia.oninput=()=>{p.d=dia.value=dia.value.replace(/\D/g,'');valida();mudou()};
      dia.onkeydown=e=>{if(e.key==='Enter')add.click()};
      b.onclick=()=>{d.pessoas.splice(i,1);pinta();mudou()};
      return linha;
    }));
    if(foco)linhas.lastElementChild?.querySelector('input').focus();
  };
  const add=el('button',{type:'button',className:'botao contorno pequeno',textContent:'Adicionar pessoa'}),limpar=el('button',{type:'button',className:'botao contorno pequeno',textContent:'Limpar lista'});
  add.onclick=()=>{d.pessoas.push({n:'',d:'',e:d.pessoas.at(-1)?.e||'interplan'});pinta(true);mudou()};
  let antes=null;
  limpar.onclick=()=>{
    if(antes){d.pessoas.splice(0,d.pessoas.length,...antes);antes=null;limpar.textContent='Limpar lista'}
    else if(d.pessoas.length){antes=d.pessoas.slice();d.pessoas.length=0;limpar.textContent='Desfazer';setTimeout(()=>{antes=null;limpar.textContent='Limpar lista'},8000)}
    pinta();mudou();
  };
  const colar=el('textarea',{rows:5,ariaLabel:'Lista para colar',placeholder:'Maria Souza 05/12\nJosé Lima 18/12'+(J?' Interpet':'')}),usar=el('button',{type:'button',className:'botao contorno pequeno',textContent:'Usar esta lista'});
  usar.onclick=()=>{
    const {ok,fora}=lerLista(colar.value,d.mes);
    if(ok.length){d.pessoas.splice(0,d.pessoas.length,...ok);colar.value='';pinta();mudou()}
    toast(!ok.length&&!fora?'Cole a lista primeiro':`${ok.length} em ${MESES[d.mes]}`+(fora?` · ${fora} de outro mês ${fora>1?'ficaram':'ficou'} de fora`:''));
  };
  const det=el('details',{},el('summary',{textContent:'Colar lista pronta'}),el('p',{textContent:'Uma pessoa por linha, com o nome e a data. Pode copiar direto do Excel.'+(J?' Quem for da Interpet leva a palavra Interpet na linha.':'')}),colar,usar);
  caixa.append(cab,linhas,vazio,el('div',{className:'acoes'},add,limpar),det);pinta();
  return caixa;
}

function unidades(d,max,mudou){
  const linhas=el('div'),add=el('button',{type:'button',className:'botao contorno pequeno',textContent:'Adicionar unidade'});
  const cab=el('div',{className:'cabeca unidade'},el('span',{textContent:'Unidade'}),el('span',{textContent:'Data'}),el('span',{textContent:'Horário'}),el('span'));cab.setAttribute('aria-hidden','true');
  const pinta=foco=>{
    add.disabled=d.unidades.length>=max;
    linhas.replaceChildren(...d.unidades.map((u,i)=>{
      const campo=(k,ph,rot,mais={})=>{const e=el('input',{type:'text',value:u[k],placeholder:ph,ariaLabel:`${rot} da unidade ${i+1}`,autocomplete:'off',maxLength:k==='u'?40:6,...mais});
        const v=()=>k!=='u'&&e.setAttribute('aria-invalid',!!e.value&&!(k==='d'?dataTxt:horaTxt)(e.value));v();e.oninput=()=>{u[k]=e.value;mudou()};e.onchange=v;return e};
      const b=el('button',{type:'button',className:'tirar',ariaLabel:`Remover unidade ${i+1}`,innerHTML:X,disabled:d.unidades.length<2});
      b.onclick=()=>{d.unidades.splice(i,1);pinta();mudou()};
      return el('div',{className:'pessoa unidade'},campo('u','Pres. Prudente','Nome',{className:'nome'}),campo('d','29/06','Data',{className:'dia'}),campo('h','16h30','Horário',{className:'dia'}),b);
    }));
    if(foco)linhas.lastElementChild.querySelector('input').focus();
  };
  add.onclick=()=>{d.unidades.push({u:'',d:'',h:''});pinta(true);mudou()};pinta();
  return el('div',{className:'lista'},cab,linhas,el('div',{className:'acoes'},add));
}

/* Devolve atualizar(): refaz os textos que dependem dos outros campos */
export function montar(alvo,mod,d,marca,{mudou,recarregar,toast,nomes}){
  const fim=[];alvo.replaceChildren();
  for(const c of mod.campos){
    if(c.se&&!c.se(d,marca))continue;
    if(c.tipo==='pessoas'){alvo.append(el('h2',{className:'titulo',textContent:c.titulo}),pessoas(d,marca,mudou,toast));continue}
    if(c.tipo==='unidades'){alvo.append(el('h2',{className:'titulo',textContent:c.titulo}),unidades(d,c.max,mudou));continue}
    if(c.tipo==='empresa'){
      const bs=['interplan','interpet'].map(k=>el('button',{type:'button',className:'aba',textContent:EMP[k][0]})),pinta=()=>bs.forEach((b,i)=>b.setAttribute('aria-pressed',(d.e==='interpet')===(i===1)));
      bs.forEach((b,i)=>b.onclick=()=>{d.e=i?'interpet':'interplan';mudou()});pinta();fim.push(pinta);
      const gr=el('div',{className:'acoes',role:'group',ariaLabel:c.rotulo},...bs);alvo.append(el('div',{className:'campo'},el('span',{className:'rotulo',textContent:c.rotulo}),gr));continue;
    }
    if(c.tipo==='legenda'){
      const t=el('textarea',{rows:9,readOnly:true,ariaLabel:'Texto do post'}),b=el('button',{type:'button',className:'botao contorno pequeno',textContent:'Copiar texto'});
      b.onclick=async()=>{try{await navigator.clipboard.writeText(t.value);toast('Texto copiado')}catch(e){t.select();toast('Selecionado: use Ctrl+C')}};
      const p=()=>{t.value=c.texto(d,marca)};p();fim.push(p);
      alvo.append(el('details',{},el('summary',{textContent:'Texto do post para o LinkedIn'}),t,b));continue;
    }
    const id='c-'+c.id,rot=el('label',{htmlFor:id},c.rotulo);if(c.dica)rot.append(' ',el('span',{className:'dica',textContent:c.dica}));
    let e;
    if(c.tipo==='mes'){e=el('select',{id},...MESES.map((m,i)=>el('option',{value:i,textContent:m})));e.value=d.mes;e.onchange=()=>{d.mes=+e.value;recarregar()}}
    else{
      e=c.tipo==='area'?el('textarea',{id,rows:c.linhas,maxLength:3000}):el('input',{type:'text',id,maxLength:160,autocomplete:'off'});
      e.placeholder=c.exemplo||'';e.value=c.ler?c.ler(d,marca):d[c.id]??'';
      if(c.tipo==='numero'){e.inputMode='numeric';e.maxLength=2;e.className='curto'}
      if(c.gravar){fim.push(()=>{if(document.activeElement!==e)e.value=c.ler(d,marca)});e.onblur=()=>{e.value=c.ler(d,marca)}}
      if(c.sugestoes&&nomes){
        const dl=el('datalist',{id:id+'-lista'});e.setAttribute('list',dl.id);alvo.append(dl);
        nomes().then(ps=>{dl.replaceChildren(...ps.map(p=>el('option',{value:p.n})));e.addEventListener('input',()=>{const p=ps.find(x=>x.n===e.value);if(p&&d.e){d.e=p.e||'interplan';mudou()}})}).catch(()=>{});
      }
      e.oninput=()=>{if(c.tipo==='numero')e.value=e.value.replace(/\D/g,'');c.gravar?c.gravar(d,marca,e.value):d[c.id]=e.value;mudou()};
    }
    alvo.append(el('div',{className:'campo'},rot,e));
  }
  if(mod.vazio){const b=el('button',{type:'button',className:'botao contorno pequeno',textContent:'Limpar campos'});b.onclick=()=>{Object.assign(d,mod.vazio());recarregar(true)};alvo.append(el('div',{className:'acoes'},b))}
  return ()=>fim.forEach(f=>f());
}
export {el};
