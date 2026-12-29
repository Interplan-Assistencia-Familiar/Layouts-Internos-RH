/* ============================================================
   CONFIGURAÇÃO DO SISTEMA
   Cole aqui os dados do seu projeto do Firebase
   (Console do Firebase → Configurações do projeto → Seus apps → Web).

   Estes valores não são senha: podem ficar no GitHub. Quem protege
   os dados são as regras do arquivo firestore.rules.
   ============================================================ */
export const firebaseConfig={
  apiKey:'AIzaSyC4w5vWJX2ZdpqVQJnH-UCBFSMwJxMj9PA',
  authDomain:'rh-layouts-interplan.firebaseapp.com',
  projectId:'rh-layouts-interplan',
  storageBucket:'rh-layouts-interplan.firebasestorage.app',
  messagingSenderId:'991889353279',
  appId:'1:991889353279:web:7e150554c9b8ce4e53a68a'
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
