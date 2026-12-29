/* ============================================================
   CONFIGURAÇÃO DO SISTEMA
   Cole aqui os dados do seu projeto do Firebase
   (Console do Firebase → Configurações do projeto → Seus apps → Web).

   Estes valores não são senha: podem ficar no GitHub. Quem protege
   os dados são as regras do arquivo firestore.rules.
   ============================================================ */
export const firebaseConfig={
  apiKey:'',
  authDomain:'',
  projectId:'',
  storageBucket:'',
  messagingSenderId:'',
  appId:''
};

/* Sai sozinho depois deste tempo sem uso (em minutos) */
export const MINUTOS_SEM_USO=60;

/* Redes do rodapé. Link vazio = ícone não aparece. */
export const REDES={
  instagram:'https://www.instagram.com/interplanonline/',
  facebook:'https://www.facebook.com/interplanonline/',
  tiktok:'https://www.tiktok.com/@interplan.prudente'
};

/* Modo de demonstração: só para prévia, sem login e sem banco. Deixe false. */
export const DEMO=false;
