# Layouts internos · RH Interplan

Sistema do RH que reúne a geração de artes num lugar só, com login. A pessoa escolhe a arte e a empresa, preenche os dados e baixa em PNG ou PDF, sempre no padrão da marca.

| Arte | Situação |
|---|---|
| Vagas | pronta (Interplan, Interpet, Amax, Clínica Dearo, Amor Eterno e sem marca) |
| Aniversários | pronta (Interplan e Interpet juntas, Amax, Clínica Dearo e Amor Eterno) |
| Tempo de casa | pronta: título e texto mudam conforme os anos (1 a 59) |
| Carta aniversariante | pronta: sugere os nomes das listas de aniversariantes |
| Festinhas | pronta: de uma a quatro unidades por arte |

Em Tempo de casa, Carta e Festinhas, Interplan e Interpet saem separadas, cada uma na sua cor. Em Aniversários, as duas continuam na mesma arte.

As duas cartas saem **só em PDF**, para a gráfica: A4 com 3 mm de sangria, marcas de corte e de registro. A imagem vai a 300 dpi, em RGB.

Nos textos, o que fica *entre asteriscos* sai em destaque.

## Colocar no ar (uma vez só)

### 1. Criar o projeto no Firebase
1. Em <https://console.firebase.google.com>, clique em **Criar projeto** (ex.: `rh-layouts-interplan`). O plano gratuito atende.
2. **Authentication → Sign-in method:** ative **E-mail/senha**.
3. **Authentication → Settings → Password policy:** exija pelo menos 10 caracteres.
4. **Firestore Database → Criar banco de dados**, em **modo de produção**, na região `southamerica-east1` (São Paulo).
5. **Firestore → Regras:** apague o que estiver lá, cole o conteúdo de `firestore.rules` e clique em **Publicar**. Sem este passo o sistema não abre para ninguém.

### 2. Ligar o sistema ao projeto
1. **Configurações do projeto → Seus apps → Web (`</>`)**, registre o app e copie os valores de `firebaseConfig`.
2. Cole em `js/config.js`. Esses valores não são senha e podem ir para o GitHub: quem protege os dados são as regras.

### 3. Criar o primeiro administrador
1. **Authentication → Users → Add user:** seu e-mail e uma senha forte. Copie o **User UID**.
2. **Firestore → Iniciar coleção** `usuarios`. No ID do documento, cole o UID. Campos:

| Campo | Tipo | Valor |
|---|---|---|
| `nome` | string | seu nome |
| `email` | string | seu e-mail |
| `papel` | string | `admin` |
| `ativo` | boolean | `true` |

Os próximos acessos você cria dentro do sistema: **Olá, você → Equipe e acessos → Convidar**.

### 4. Publicar
Suba a pasta para o GitHub e ative **Settings → Pages → branch `main`, pasta raiz**.

## Como a segurança funciona

- **Só entra quem foi liberado.** Ter conta não basta: é preciso um perfil ativo, que só o administrador cria.
- **Cada pessoa cria a própria senha**, por um link no e-mail. O administrador não vê a senha de ninguém.
- **Bloquear tira a pessoa na hora**, mesmo com o sistema aberto.
- **Sai sozinho** ao fechar o navegador ou depois de 60 minutos sem uso (`js/config.js`).
- **As listas ficam no banco**, protegidas pelas regras, e são compartilhadas pela equipe. Os rascunhos das outras artes são só de quem escreveu.

O que o login **não** esconde: o código, os logos e os fundos, que são arquivos públicos do site. Por isso, **nunca coloque nomes ou datas de colaboradores no código**.

## Testar no computador

```bash
python3 -m http.server 8000
```
Abra `http://localhost:8000`. Com dois cliques no `index.html` o sistema não abre. Para ver sem login, com dados de exemplo, mude `DEMO` para `true` em `js/config.js` e volte para `false` antes de publicar.

## Estrutura

```
index.html              telas de login e do sistema
css/estilo.css          visual (cores no topo)
js/config.js            Firebase, tempo de uso e redes sociais do rodapé
js/main.js              menu, login, equipe e gravação
js/dados.js             conversa com o Firebase
js/dados-demo.js        dados de exemplo do modo de demonstração
js/formulario.js        monta os campos de cada arte
js/base.js              logos, fundos, confetes e balões
js/marcas.js            cores de cada empresa
js/logos.js             logos e título em vetor
js/letreiros.js         letreiros das cartas e do Dia de Festa em vetor
js/exportar.js          PNG e PDF
js/modulos/             uma arte por arquivo
lib/firebase.js         biblioteca do Firebase (versão 13.5.1)
favicon/ · assets/      ícones e imagens
firestore.rules         regras de acesso do banco
```

## Fontes

- **Final Six:** vem do kit da Adobe (`ocm0ozh`). Se não carregar, entra a Livvic.
- **Autography:** letra de assinatura das cartas, em `assets/fontes/Autography.otf`. A cópia atual é a versão demo, só para uso pessoal, então está no `.gitignore` e **não sobe para o GitHub**. Sem ela, o site usa a WindSong. Depois de comprar a licença que cubra uso comercial e em site, troque o arquivo pelo comprado, com o mesmo nome, e apague a linha dele no `.gitignore`.

## Adicionar uma arte

Crie um arquivo em `js/modulos/` seguindo o `aniversarios.js` (empresas, formatos, campos e o desenho) e troque a linha dela em `js/modulos/index.js`.
