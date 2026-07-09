# Meu Site (React + Vite)

Front-end para o seu backend de controle de despesas (Express + Sequelize + JWT), com telas de **Login**, **Cadastro**, **Home**, **Dashboard** e **Categorias**.

## Como rodar

```bash
npm install
cp .env.example .env   # confira a URL/porta do seu backend
npm run dev
```

O app sobe em `http://localhost:5173`.

⚠️ **Verifique o prefixo das rotas**: no `.env`, `VITE_API_URL` aponta para `http://localhost:3000` por padrão. Se no seu `server.js`/`app.js` o router estiver montado com um prefixo (ex: `app.use('/api', router)`), ajuste para `http://localhost:3000/api`.

## Estrutura

```
src/
  services/api.js         -> toda a comunicação com o backend (fetch)
  services/jwt.js          -> decodifica o token pra extrair id/email
  context/AuthContext.jsx  -> guarda o usuário logado e o token
  components/
    Navbar.jsx             -> menu lateral
    ProtectedRoute.jsx     -> bloqueia páginas para quem não está logado
  pages/
    Login.jsx
    Register.jsx
    Home.jsx
    Dashboard.jsx           -> total gasto + lista de despesas + form de nova despesa
    Category.jsx            -> CRUD de categorias
  index.css                -> todo o CSS do projeto
```

## Endpoints usados (baseado no seu backend)

| Ação | Endpoint | Método | Autenticado | Corpo |
|---|---|---|---|---|
| Registrar | `/register` | POST | não | `{ email, password, name }` |
| Login | `/login` | POST | não | `{ email, password }` → retorna `{ token }` |
| Listar despesas | `/expenses` | GET | sim | - |
| Criar despesa | `/expenses` | POST | sim | `{ categoriaId, title, amount, date, description }` |
| Buscar despesa | `/expenses/:id` | GET | sim | - |
| Atualizar despesa | `/expenses/:id` | PUT | sim | `{ title, amount, date, description }` |
| Remover despesa | `/expenses/:id` | DELETE | sim | - |
| Total gasto | `/expenses/summary/total` | GET | sim | - |
| Listar categorias | `/categoria` | GET | sim | - |
| Criar categoria | `/categoria` | POST | sim | `{ title, description }` |
| Buscar categoria | `/categoria/:id` | GET | sim | - |
| Atualizar categoria | `/categoria/:id` | PUT | sim | `{ title, description }` |
| Remover categoria | `/categoria/:id` | DELETE | sim | - |

O token é salvo no `localStorage` e enviado automaticamente em `Authorization: Bearer <token>` em toda requisição autenticada.

## Observações sobre o backend

- O login retorna só `{ token }` (sem dados do usuário), então o front decodifica o próprio JWT para exibir e-mail/id — não precisa mexer em nada, mas é bom saber que a origem desse dado é o token, não uma resposta de perfil.
- Encontrei dois arquivos diferentes chamados `view/categoria.js` entre os que você mandou (um mais limpo indo direto ao model, outro passando por um `controller/categoria.js` com alguns bugs — comparações erradas e `res.jsno` em vez de `res.json`). O front foi feito para funcionar com qualquer um dos dois, já que o formato de entrada/saída (`title`, `description`) é o mesmo nos dois. Vale revisar qual dos dois está de fato ativo no seu `routes/user.js` e, se for o com bugs, corrigir os typos (`jsno` → `json`, comparações `=`/`!=-`).
