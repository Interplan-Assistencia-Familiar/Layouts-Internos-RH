/* Login e banco de dados (Firebase).
   Coleções: usuarios/{uid} · listas/{empresa_mes} · rascunhos/{uid_modulo}
   Quem pode ler e gravar cada uma está em firestore.rules. */
import {firebaseConfig} from './config.js';
import {initializeApp,deleteApp,initializeAuth,browserSessionPersistence,inMemoryPersistence,onAuthStateChanged,signInWithEmailAndPassword,
  createUserWithEmailAndPassword,sendPasswordResetEmail,signOut,deleteUser,getFirestore,doc,getDoc,setDoc,updateDoc,onSnapshot,collection,getDocs,serverTimestamp} from '../lib/firebase.js';

export const configurado=!!(firebaseConfig.apiKey&&firebaseConfig.projectId);
let auth,db;
export function iniciar(){
  const app=initializeApp(firebaseConfig);
  auth=initializeAuth(app,{persistence:browserSessionPersistence}); /* fechou o navegador, saiu */
  auth.languageCode='pt-BR';db=getFirestore(app);
}
/* Chama cb(null) sem login, cb({erro}) sem acesso liberado ou cb(perfil) */
export function observarLogin(cb){
  let parar=null;
  onAuthStateChanged(auth,u=>{
    if(parar){parar();parar=null}
    if(!u)return cb(null);
    /* fica de olho no perfil: se o acesso for bloqueado, a pessoa sai na hora */
    parar=onSnapshot(doc(db,'usuarios',u.uid),s=>{
      if(!s.exists()&&s.metadata.fromCache)return cb({erro:'Sem conexão com o banco de dados. Confira a internet e tente de novo.'});
      const p=s.data();
      if(!p||p.ativo!==true)return cb({erro:'Seu acesso ainda não foi liberado. Fale com o administrador do sistema.'});
      cb({uid:u.uid,email:u.email,nome:p.nome,papel:p.papel});
    },e=>{
      console.error('Leitura do perfil:',e.code,e.message);
      cb({erro:e.code==='permission-denied'?'O banco recusou a leitura do seu perfil. O administrador precisa publicar as regras do arquivo firestore.rules no Firebase.':'Não foi possível confirmar seu acesso. Tente de novo em instantes.'});
    });
  });
}
export async function entrar(email,senha){
  try{await signInWithEmailAndPassword(auth,email.trim(),senha);return ''}
  catch(e){
    if(e.code==='auth/too-many-requests')return 'Muitas tentativas. Espere alguns minutos ou redefina a senha.';
    if(e.code==='auth/network-request-failed')return 'Sem conexão. Confira a internet e tente de novo.';
    return 'E-mail ou senha incorretos.'; /* de propósito não diz qual dos dois */
  }
}
export const sair=()=>signOut(auth);
export async function redefinirSenha(email){
  try{await sendPasswordResetEmail(auth,email.trim())}
  catch(e){if(e.code==='auth/network-request-failed'||e.code==='auth/too-many-requests')return false;if(e.code==='auth/invalid-email')return false}
  return true;
}
const eu=()=>auth.currentUser.uid;

/* ---------- Rascunho de cada pessoa ---------- */
export async function lerRascunho(modulo){const s=await getDoc(doc(db,'rascunhos',eu()+'_'+modulo));return s.exists()?s.data().dados:null}
export const salvarRascunho=(modulo,dados)=>setDoc(doc(db,'rascunhos',eu()+'_'+modulo),{uid:eu(),dados,em:serverTimestamp()});

/* ---------- Listas de aniversariantes, compartilhadas pela equipe ---------- */
/* Só entrega o que veio do servidor: sem internet, uma lista que não carregou pareceria vazia e poderia ser gravada por cima */
export const assinarLista=(chave,cb,erro)=>onSnapshot(doc(db,'listas',chave),{includeMetadataChanges:true},s=>{
  if(s.metadata.fromCache||s.metadata.hasPendingWrites)return;
  cb(s.exists()?s.data().pessoas.map(({n,d,e})=>({n,d,e})):[]);
},erro);
export async function lerLista(chave){const s=await getDoc(doc(db,'listas',chave));return s.exists()?s.data().pessoas:[]}
export const salvarLista=(chave,pessoas)=>setDoc(doc(db,'listas',chave),{pessoas,por:eu(),em:serverTimestamp()});

/* ---------- Equipe (só administrador) ---------- */
export async function listarEquipe(){const s=await getDocs(collection(db,'usuarios'));return s.docs.map(d=>({uid:d.id,...d.data()})).sort((a,b)=>a.nome.localeCompare(b.nome,'pt'))}
export const alterarPessoa=(uid,campos)=>updateDoc(doc(db,'usuarios',uid),campos);
export async function convidar({nome,email,papel}){
  /* Cria a conta numa conexão separada (para não derrubar o login do administrador), com uma senha
     sorteada que ninguém vê. A pessoa recebe um e-mail e define a própria senha. */
  const app2=initializeApp(firebaseConfig,'convite-'+Date.now()),auth2=initializeAuth(app2,{persistence:inMemoryPersistence});
  try{
    const senha=Array.from(crypto.getRandomValues(new Uint8Array(24)),b=>b.toString(16).padStart(2,'0')).join('')+'aA1!';
    const {user}=await createUserWithEmailAndPassword(auth2,email.trim(),senha);
    try{await setDoc(doc(db,'usuarios',user.uid),{nome:nome.trim(),email:email.trim().toLowerCase(),papel,ativo:true})}
    catch(e){await deleteUser(user).catch(()=>{});throw e}
    await signOut(auth2);
    return await redefinirSenha(email)?'':'O acesso foi criado, mas o e-mail não saiu. Use “Reenviar e-mail”.';
  }catch(e){
    if(e.code==='auth/email-already-in-use')return 'Este e-mail já tem cadastro. Procure a pessoa na lista e libere o acesso.';
    if(e.code==='auth/invalid-email')return 'Confira o e-mail digitado.';
    console.error(e);return 'Não foi possível criar o acesso. Tente de novo.';
  }finally{deleteApp(app2).catch(()=>{})}
}
