import {DEMO,MINUTOS_SEM_USO,REDES} from './config.js';
import {MODULOS} from './modulos/index.js';
import {MARCAS,MESES} from './marcas.js';
import {svgLogo,prontas,dois,IMG} from './base.js';
import {montar,el} from './formulario.js';
import {baixar} from './exportar.js';
const banco=await import(DEMO?'./dados-demo.js':'./dados.js');

const $=id=>document.getElementById(id),cv=$('cv'),g=cv.getContext('2d');
const toast=m=>{const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),3200)};
const pref={get(k){try{return localStorage.getItem('rh-'+k)}catch(e){return null}},set(k,v){try{localStorage.setItem('rh-'+k,v)}catch(e){}}};

/* ---------- Partes fixas ---------- */
document.querySelectorAll('[data-logo]').forEach(e=>e.innerHTML=svgLogo('interplan',e.dataset.logo==='branco'?{'#026838':'#fff','#c7c6c6':'#fff'}:null));
for(const k in REDES){const a=document.querySelector(`[data-rede=${k}]`);if(REDES[k])a.href=REDES[k];else a.remove()}
$('ano').textContent=new Date().getFullYear();

/* ---------- Estado ---------- */
let eu=null,mod=null,marca='',fmt='',d=null,atualizar=()=>{},pararLista=null,salvarDepois=null,pendente=null,vez=0,fontes=false;
const resumo=l=>JSON.stringify(l.map(p=>[p.n,p.d,p.e]));
const chaveLista=()=>marca+'_'+dois(d.mes+1);

/* ---------- Gravação: espera a pessoa parar de digitar ---------- */
function estado(t,erro){$('salvo').textContent=t;$('salvo').classList.toggle('erro',!!erro)}
function gravar(){
  clearTimeout(salvarDepois);salvarDepois=null;if(!pendente)return;
  const p=pendente;pendente=null;
  Promise.all(p.map(f=>f())).then(()=>{if(!pendente)estado('Tudo salvo')}).catch(e=>{console.error(e);estado('Não foi possível salvar. Confira a internet.',true)});
}
function agendar(){
  if(!d)return;const {pessoas,...resto}=structuredClone(d),id=mod.id,k=mod.lista&&chaveLista();
  pendente=[()=>banco.salvarRascunho(id,resto)];
  if(mod.lista)pendente.push(()=>banco.salvarLista(k,pessoas));
  estado('Salvando…');clearTimeout(salvarDepois);salvarDepois=setTimeout(gravar,900);
}
addEventListener('pagehide',gravar);

/* ---------- Tela ---------- */
function desenhar(){
  if(!fontes||!mod?.desenhar||!d)return;
  const F=mod.formatos[fmt];if(cv.width!==F.W||cv.height!==F.H){cv.width=F.W;cv.height=F.H}
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
  const av=mod.desenhar(g,d,marca,fmt);
  $('aviso').textContent=av.join(' ');$('aviso').hidden=!av.length;
  $('medida').textContent=F.medida||`${F.nome} · ${F.W}×${F.H} px`;
}
function mudou(){desenhar();atualizar();agendar()}
function formulario(){
  atualizar=montar($('campos'),mod,d,marca,{mudou,toast,nomes:mod.usaLista&&nomesDoMes,recarregar:async limpou=>{if(limpou){formulario();mudou();return}const {pessoas,...r}=d;gravar();await abrirDados(r);agendarRascunho()}});
  desenhar();
}
/* sugestões de nome: listas deste mês e do próximo */
async function nomesDoMes(){
  const m=new Date().getMonth(),grupo=marca==='interplan'||marca==='interpet',lista=grupo?'interplan':marca; /* as duas dividem a mesma lista */
  const ps=(await Promise.all([m,(m+1)%12].map(x=>banco.lerLista(lista+'_'+dois(x+1))))).flat();
  return ps.filter(p=>p.n.trim()&&(!grupo||(p.e||'interplan')===marca));
}
function agendarRascunho(){if(!d)return;const {pessoas,...r}=structuredClone(d),id=mod.id;banco.salvarRascunho(id,r).catch(()=>{})}
async function abrirDados(base){
  const minha=++vez;if(pararLista){pararLista();pararLista=null}
  if(!base){base=mod.padrao();try{base={...base,...await banco.lerRascunho(mod.id)}}catch(e){console.error(e)}}
  if(minha!==vez)return;
  if(mod.lista){
    const novo={...base,pessoas:[]};let primeira=true;d=null;
    $('arte').inert=true;estado('Carregando a lista…'); /* nada é editado antes de a lista chegar */
    await new Promise(ok=>{
      pararLista=banco.assinarLista(marca+'_'+dois(novo.mes+1),ps=>{
        if(minha!==vez)return ok();
        /* mudança feita por outra pessoa da equipe: entra na tela, a menos que você esteja editando */
        if(!primeira&&(pendente||resumo(ps)===resumo(novo.pessoas)))return;
        novo.pessoas=ps;d=novo;if(primeira){$('arte').inert=false;estado('')}else toast('Lista atualizada por outra pessoa da equipe');
        primeira=false;formulario();ok();
      },e=>{console.error(e);if(minha===vez)estado('Não foi possível carregar a lista. Atualize a página.',true);ok()});
    });
  }else{d=base;$('arte').inert=false;formulario()}
}
function abrirModulo(id){
  gravar();
  mod=MODULOS.find(m=>m.id===id)||MODULOS[0];pref.set('modulo',mod.id);
  document.querySelectorAll('#menu button').forEach(b=>{b.dataset.id===mod.id?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});
  document.title=mod.nome+' · Layouts internos';
  const pronto=!!mod.desenhar;$('arte').hidden=!pronto;$('breve').hidden=pronto;$('empresa').disabled=!pronto;$('png').hidden=!!mod.soPdf;$('pdf').className='botao '+(mod.soPdf?'verde':'contorno');estado('');
  if(!pronto){vez++;if(pararLista){pararLista();pararLista=null}d=null;$('breve-nome').textContent=mod.nome;return}
  const ult=pref.get('empresa'),lista=mod.empresas;
  marca=lista.includes(ult)?ult:ult==='interpet'?'interplan':lista[0];
  $('empresa').replaceChildren(...lista.map(k=>el('option',{value:k,textContent:mod.nomes?.[k]||MARCAS[k].nome})));$('empresa').value=marca;
  const fs=Object.keys(mod.formatos);fmt=fs[0];
  $('formatos').replaceChildren(...fs.map(f=>{const b=el('button',{type:'button',className:'aba',textContent:mod.formatos[f].nome});b.setAttribute('aria-pressed',f===fmt);b.onclick=()=>{fmt=f;[...$('formatos').children].forEach(x=>x.setAttribute('aria-pressed',x===b));desenhar()};return b}));
  $('campos').replaceChildren();cv.width=mod.formatos[fmt].W;cv.height=mod.formatos[fmt].H;
  abrirDados();
}
$('menu').append(...MODULOS.map(m=>{const b=el('button',{type:'button',textContent:m.nome});b.dataset.id=m.id;b.onclick=()=>abrirModulo(m.id);return b}));
$('empresa').onchange=()=>{gravar();marca=$('empresa').value;pref.set('empresa',marca);if(!d)return abrirDados();if(mod.lista){const {pessoas,...r}=d;abrirDados(r)}else formulario()};
for(const ext of ['png','pdf'])$(ext).onclick=async()=>{
  if(!d)return;const falta=mod.valida(d);if(falta)return toast(falta);
  if(ext==='png'&&mod.soPdf)return;
  $(ext).disabled=true;desenhar();const F=mod.formatos[fmt],sg=F.sangria||0;let folha=cv;
  if(sg){ /* a mesma arte, numa folha com a sangria em volta */
    folha=document.createElement('canvas');folha.width=F.W+2*sg;folha.height=F.H+2*sg;
    const h=folha.getContext('2d');h.translate(sg,sg);mod.desenhar(h,d,marca,fmt);
  }
  toast(await baixar(folha,ext,mod.arquivo(d,marca,fmt),sg));$(ext).disabled=false;
};

/* ---------- Menu da pessoa e ajuda ---------- */
const menu=$('conta-menu'),btn=$('conta');
const abreMenu=v=>{menu.hidden=!v;btn.setAttribute('aria-expanded',v)};
btn.onclick=()=>abreMenu(menu.hidden);
addEventListener('click',e=>{if(!e.target.closest('.conta'))abreMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){abreMenu(false);btn.focus()}});
$('sair').onclick=async()=>{abreMenu(false);gravar();await banco.sair()};
$('trocar').onclick=async()=>{abreMenu(false);toast(await banco.redefinirSenha(eu.email)?'Enviamos um link para '+eu.email:'Não foi possível enviar o e-mail agora')};
$('ajuda').onclick=()=>{$('ajuda-titulo').textContent=mod.nome;$('ajuda-texto').textContent=mod.ajuda||'O layout desta arte ainda está em preparação. Assim que ficar pronto, ela aparece aqui.';$('dlg-ajuda').showModal()};
document.querySelectorAll('dialog').forEach(x=>x.addEventListener('click',e=>{if(e.target===x||e.target.closest('[data-fechar]'))x.close()}));

/* ---------- Equipe ---------- */
async function pintaEquipe(){
  const ul=$('equipe-lista');ul.textContent='Carregando…';
  let ps;try{ps=await banco.listarEquipe()}catch(e){console.error(e);ul.textContent='Não foi possível carregar a equipe.';return}
  ul.replaceChildren(...ps.map(p=>{
    const voce=p.uid===eu.uid,papel=el('select',{ariaLabel:'Papel de '+p.nome,disabled:voce},el('option',{value:'rh',textContent:'RH'}),el('option',{value:'admin',textContent:'Administrador'}));papel.value=p.papel;
    const muda=async(c,ok)=>{try{await banco.alterarPessoa(p.uid,c);toast(ok)}catch(e){console.error(e);toast('Não foi possível alterar')}pintaEquipe()};
    papel.onchange=()=>muda({papel:papel.value},'Papel alterado');
    const blo=el('button',{type:'button',className:'botao contorno pequeno',textContent:p.ativo?'Bloquear':'Liberar',disabled:voce});blo.onclick=()=>muda({ativo:!p.ativo},p.ativo?'Acesso bloqueado':'Acesso liberado');
    const re=el('button',{type:'button',className:'botao contorno pequeno',textContent:'Reenviar e-mail'});re.onclick=async()=>toast(await banco.redefinirSenha(p.email)?'E-mail enviado':'Não foi possível enviar');
    return el('li',{className:p.ativo?'':'bloqueado'},el('div',{className:'quem'},el('strong',{textContent:p.nome+(voce?' (você)':'')+(p.ativo?'':' · bloqueado')}),el('span',{textContent:p.email})),papel,re,blo);
  }));
}
$('equipe').onclick=()=>{abreMenu(false);$('dlg-equipe').showModal();pintaEquipe()};
$('convite').onsubmit=async e=>{
  e.preventDefault();const f=e.target,b=f.querySelector('button');b.disabled=true;
  const erro=await banco.convidar({nome:f.nome.value,email:f.email.value,papel:f.papel.value});b.disabled=false;
  $('convite-erro').textContent=erro;if(!erro){f.reset();toast('Convite enviado por e-mail')}pintaEquipe();
};

/* ---------- Login ---------- */
function tela(qual){for(const t of ['carregando','login','config','app'])$('tela-'+t).hidden=t!==qual}
$('form-login').onsubmit=async e=>{
  e.preventDefault();const f=e.target,b=f.querySelector('[type=submit]');$('login-msg').textContent='';b.disabled=true;
  const erro=await banco.entrar(f.email.value,f.senha.value);b.disabled=false;f.senha.value='';
  if(erro){$('login-msg').textContent=erro;f.senha.focus()}
};
$('esqueci').onclick=async()=>{
  const f=$('form-login');if(!f.email.reportValidity())return;
  $('login-msg').textContent=await banco.redefinirSenha(f.email.value)?'Se este e-mail tiver acesso, o link para criar uma nova senha chega em instantes.':'Não foi possível enviar agora. Confira o e-mail e tente de novo.';
};
let recado='';
function logou(p){
  if(!p||p.erro){
    if(p?.erro){recado=p.erro;banco.sair();return}
    eu=null;vez++;pendente=null;clearTimeout(salvarDepois);if(pararLista){pararLista();pararLista=null}
    mod=d=null;$('campos').replaceChildren();document.querySelectorAll('dialog[open]').forEach(x=>x.close());cv.width=cv.width;
    document.title='Layouts internos · Interplan';$('login-msg').textContent=recado;recado='';tela('login');return;
  }
  const novo=!eu||eu.uid!==p.uid;eu=p;
  $('conta-nome').textContent=(p.nome||'').split(' ')[0]+'!';$('conta-email').textContent=p.email;$('equipe').hidden=p.papel!=='admin';
  if(novo){tela('app');abrirModulo(pref.get('modulo'));mexeu()}
}
/* sai sozinho depois de um tempo sem uso */
let relogio;function mexeu(){clearTimeout(relogio);if(eu)relogio=setTimeout(()=>{if(!eu)return;gravar();recado='Você saiu por ficar um tempo sem usar o sistema.';banco.sair()},MINUTOS_SEM_USO*60000)}
for(const x of ['pointerdown','keydown'])addEventListener(x,mexeu,{passive:true});

if(DEMO){document.body.classList.add('demo');$('form-login').noValidate=true}
if(!banco.configurado)tela('config');
else{banco.iniciar();banco.observarLogin(logou)}
prontas().then(()=>{fontes=true;desenhar()});
document.fonts.addEventListener?.('loadingdone',desenhar);
Object.values(IMG).forEach(i=>i.addEventListener('load',desenhar));
