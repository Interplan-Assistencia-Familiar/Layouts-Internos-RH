/* Cores e símbolos de cada empresa nas artes.
   escuro = fundo na cor da marca · claro = fundo cinza-claro */
export const MARCAS={
  /* Interplan e Interpet saem juntas, no verde da Interplan. O símbolo ao lado do nome diz a empresa da pessoa. */
  interplan:{nome:'Interplan e Interpet',arquivo:'interplan-interpet',juntas:['interplan','interpet'],
    escuro:{bg:['#00652F','#005427'],brilho:'rgba(60,160,90,.42)',ink:'#fff',barra:'#75B900',barraTxt:'#fff',mes:'#7BBF00',linha:'rgba(255,255,255,.85)',
      logo:{'#c7c6c6':'#fff','#026838':'#fff'},folha:'#78B52A',contorno:'#fff',
      logoPet:{'#a78dc1':'#fff','#e0daed':'rgba(255,255,255,.4)'},iconePet:{'#a78dc1':'#fff','#e0daed':'#78B52A'}},
    claro:{bg:'#CFD5D2',cartao:'#CDD3D0',ink:'#1A5C2D',barra:'#69C52F',barraTxt:'#fff',mes:'#69C52F',linha:'#1A5C2D',
      logo:{'#c7c6c6':'#1A5C2D','#026838':'#1A5C2D'},folha:'#69C52F',contorno:'#fff',
      logoPet:{'#a78dc1':'#1A5C2D','#e0daed':'#8DB898'},iconePet:{'#a78dc1':'#1A5C2D','#e0daed':'#fff'}}},
  /* Interpet sozinha, no lilás da marca: cartas e festinhas (em Aniversários ela sai junto com a Interplan) */
  interpet:{nome:'Interpet',logoW:651,simbolo:{idx:[0,1,2,3],box:[0,0,404,407]},fundo:{w:.95,x:.38,y:.42},
    escuro:{bg:['#6A4F8C','#3A2952'],brilho:'rgba(190,160,225,.32)',ink:'#fff',barra:'#A78DC1',barraTxt:'#fff',mes:'#D2C0EA',linha:'rgba(255,255,255,.85)',
      logo:{'#a78dc1':'#fff','#e0daed':'rgba(255,255,255,.4)'},icone:{'#a78dc1':'#fff','#e0daed':'#A78DC1'}}},
  amax:{nome:'Amax',logoW:500,simbolo:{idx:[0],box:[1085,0,556,510],corte:[[1130,520],[1230,330],[1230,-10],[1660,-10],[1660,520]]},fundo:{w:1.45,x:-.25,y:.62},
    escuro:{bg:['#46691D','#23390D'],brilho:'rgba(150,200,70,.30)',ink:'#fff',barra:'#F07F1A',barraTxt:'#fff',mes:'#F7902F',linha:'rgba(255,255,255,.85)',logo:{},icone:{}},
    claro:{bg:'#D8DCD0',cartao:'#D5D9CC',ink:'#2F4A12',barra:'#F07F1A',barraTxt:'#fff',mes:'#F07F1A',linha:'#2F4A12',logo:{'#89be30':'#6FA31F'},icone:{'#89be30':'#6FA31F'}}},
  dearo:{nome:'Clínica Dearo',logoW:760,simbolo:{idx:[38,39],box:[0,0,415,332]},fundo:{w:1,x:.4,y:.42},
    escuro:{bg:['#C62F30','#861B1C'],brilho:'rgba(255,130,120,.30)',ink:'#fff',barra:'#fff',barraTxt:'#B32627',mes:'#FFC4BD',linha:'rgba(255,255,255,.85)',
      logo:{'#c12c2d':'#fff','#616160':'rgba(255,255,255,.82)'},icone:{'#c12c2d':'#fff','#616160':'#FFB3AB'}},
    claro:{bg:'#E0DAD9',cartao:'#DDD6D5',ink:'#8A1D1E',barra:'#C12C2D',barraTxt:'#fff',mes:'#C12C2D',linha:'#8A1D1E',logo:{},icone:{}}},
  amoreterno:{nome:'Amor Eterno',logoW:800,simbolo:{idx:[0],box:[0,0,415,324]},fundo:{w:1.05,x:.3,y:.44},
    escuro:{bg:['#1D3578','#0A1738'],brilho:'rgba(80,147,236,.34)',ink:'#fff',barra:'#4F93EC',barraTxt:'#fff',mes:'#6FAAF5',linha:'rgba(255,255,255,.85)',
      logo:{'#4f93ec':'#fff','#1a2f6b':'#fff'},icone:{'#4f93ec':'#8FBDF8'}},
    claro:{bg:'#D6DBE4',cartao:'#D2D8E2',ink:'#1A2F6B',barra:'#4F93EC',barraTxt:'#fff',mes:'#3F82DC',linha:'#1A2F6B',logo:{'#4f93ec':'#1A2F6B'},icone:{'#4f93ec':'#3F82DC'}}}
};
export const GRUPO=['interplan','amax','dearo','amoreterno'];
/* Artes em que Interplan e Interpet saem separadas */
export const SEPARADAS=['interplan','interpet','amax','dearo','amoreterno'],SO_INTERPLAN={interplan:'Interplan'};
export const MESES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
export const DIAS=[31,29,31,30,31,30,31,31,30,31,30,31];
