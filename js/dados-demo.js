/* Substituto do banco para a prévia: tudo fica só na memória desta aba. */
const mem={rascunhos:{tempo:{nome:'Roberto Carlos'},carta:{nome:'Roberto Carlos'},festinhas:{unidades:[{u:'Pres. Prudente',d:'29/06',h:'16h30'},{u:'Assis',d:'25/06',h:'16h30'},{u:'Martinópolis',d:'26/06',h:'16h30'}]}},listas:{},equipe:[{uid:'1',nome:'Usuário de teste',email:'teste@exemplo.com.br',papel:'admin',ativo:true},{uid:'2',nome:'Pessoa do RH',email:'rh@exemplo.com.br',papel:'rh',ativo:true}]};
mem.listas['interplan_'+dois(new Date().getMonth()+1)]=[{n:'Maria Souza',d:'5',e:'interplan'},{n:'José Lima',d:'12',e:'interpet'},{n:'Ana Beatriz Rocha',d:'18',e:'interplan'},{n:'Carlos Prado',d:'23',e:'interplan'},{n:'Lívia Moraes',d:'28',e:'interpet'}];
function dois(n){return String(n).padStart(2,'0')}
let aviso;
export const configurado=true;
export const iniciar=()=>{};
export const observarLogin=cb=>{aviso=cb;cb(null)};
export const entrar=async()=>{aviso({uid:'1',email:'teste@exemplo.com.br',nome:'Usuário de teste',papel:'admin'});return ''};
export const sair=async()=>aviso(null);
export const redefinirSenha=async()=>true;
export const lerRascunho=async m=>mem.rascunhos[m]||null;
export const salvarRascunho=async(m,d)=>{mem.rascunhos[m]=structuredClone(d)};
export const assinarLista=(k,cb)=>{cb(structuredClone(mem.listas[k]||[]));return ()=>{}};
export const lerLista=async k=>structuredClone(mem.listas[k]||[]);
export const salvarLista=async(k,p)=>{mem.listas[k]=structuredClone(p)};
export const listarEquipe=async()=>structuredClone(mem.equipe);
export const alterarPessoa=async(uid,c)=>{Object.assign(mem.equipe.find(p=>p.uid===uid),c)};
export const convidar=async p=>{mem.equipe.push({uid:String(mem.equipe.length+1),ativo:true,...p});return ''};
