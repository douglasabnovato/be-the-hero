# Deploy · Be The Hero

> **Estado em 16/11/2026: fora do ar.** Nada foi criado no Render nem no Neon. `https://be-the-hero-web.onrender.com` respondeu 404 com `x-render-routing: no-server` (nome livre). A decisão de publicar é do responsável (#15). Projeto de estudo (N1): publicar não é obrigatório.

Guia para publicar a API e o painel web das ONGs sem custo. O app móvel (Expo) não entra: ele só aponta para a API publicada.

## 1. Decisão de hospedagem

| Opção | Resultado |
|---|---|
| **Render: API (Web Service) + painel (Static Site) num Blueprint, banco no Neon (escolhida)** | Um `render.yaml` cria os dois serviços, já com `VITE_API_URL` e `CORS_ORIGINS` apontando um para o outro, e publica a cada push na `master` |
| Painel no GitHub Pages + API no Render | Outro pipeline, `base` e `404.html` extras e mais uma origem no CORS |
| PostgreSQL gratuito do Render | Expira 30 dias depois de criado; o Neon segue gratuito |
| Publicar o app nas lojas | Fora do escopo: o app roda no Expo Go |

## 2. O que já está pronto no repositório

| Item | Arquivo | Por quê |
|---|---|---|
| Serviços `be-the-hero-ongs-api` e `be-the-hero-web` | `render.yaml` | Em 16/11/2026, `be-the-hero-api.onrender.com` respondia 200 com a API de outro projeto. Os dois nomes novos estavam livres |
| `CORS_ORIGINS` e `VITE_API_URL` cruzados | `render.yaml` | Só a `DATABASE_URL` fica para digitar; o `AUTH_SECRET` o Render gera |
| `NODE_VERSION` `"22"` | `render.yaml` | Mesma versão do CI |
| `npm ci` sem compilar | `backend/.npmrc` | O `better-sqlite3` 13.2 traz binário pronto; o build da API fica mais curto |
| Migrações na subida, `/health`, `trust proxy`, TLS no PostgreSQL | `backend/src` | A API cria as tabelas sozinha no banco vazio |
| Regra de *rewrite* e saída `build/` | `render.yaml`, `frontend/vite.config.js` | F5 em `/profile` não dá 404 |

## 3. Limites do plano gratuito

- A API dorme depois de 15 min sem acesso e leva cerca de 1 min para acordar. O site estático não dorme.
- As 750 horas mensais do Render são da conta inteira.
- O Neon suspende o banco parado (acorda em cerca de 1 s) e dá 1 GB por projeto.

## 4. Segurança e dados pessoais

- O banco do Neon nasce vazio. Nenhum dado do `db.sqlite` local vai para produção.
- **Não rode `npm run seed` em produção.** Os IDs da seed de demonstração são públicos. Com `DATABASE_URL` no ambiente ou no `.env`, o `npm run seed` sai com erro antes de qualquer migração (#36).
- A lista pública mostra e-mail, WhatsApp e cidade da ONG; é o que permite o contato. A tela de cadastro avisa isso acima do botão (#34). Numa demonstração, cadastre só ONGs fictícias (`@exemplo.test`, DDD 00).
- `AUTH_SECRET` e `DATABASE_URL` ficam só no painel do Render. Nunca no Git.
- A API confere o certificado do banco, mesmo que o endereço venha sem `sslmode`. Não acrescente `uselibpqcompat=true` ao endereço: com ele, o `sslmode=require` deixa de conferir. `DATABASE_SSL=false` serve só para um PostgreSQL local.

## 5. Passo a passo (responsável)

### Etapa 1 · Banco no Neon, num projeto só para este app

Crie **um projeto no Neon só para este app** (`be-the-hero`), com o usuário e o banco que já vêm nele. Os usuários criados no painel do Neon são administradores: leem e gravam em todos os bancos do mesmo projeto ([Neon, roles](https://neon.com/docs/manage/roles)). Com vários apps num projeto, a senha de um abriria os dados dos outros. O plano gratuito aceita 100 projetos, cada um com 1 GB e 100 horas de computação por mês ([Neon, planos](https://neon.com/docs/introduction/plans), lido em 27/12/2026).

1. Entrar em **neon.com** com a conta do GitHub.
2. **New Project**: nome `be-the-hero`, região **AWS US West 2 (Oregon)**, a mesma padrão do Render. Não use um projeto que já tenha outro app.
3. No projeto, botão **Connect**: desligar **Connection pooling** e copiar a string inteira, como veio.
4. Conferir o formato: `postgresql://USUARIO:SENHA@ep-xxxx.us-west-2.aws.neon.tech/BANCO?sslmode=require&channel_binding=require`. Troque `sslmode=require` por `sslmode=verify-full`: a conferência do certificado é a mesma de hoje, o aviso do `pg` no log some, e ela continua valendo quando o `pg` 9 mudar o sentido de `require`.
5. Guardar a string no gerenciador de senhas. Ela vai só no painel do Render: não cole em issue, commit ou chat.

### Etapa 2 · Serviços no Render

1. Entrar em **render.com** com a conta do GitHub e liberar o repositório `be-the-hero`.
2. **New → Blueprint**, repositório `douglasabnovato/be-the-hero`, branch `master`.
3. O Render pede uma variável: `DATABASE_URL` = string da Etapa 1. As outras vêm do `render.yaml`.
4. Conferir `be-the-hero-ongs-api` (Free) e `be-the-hero-web` (Static) e clicar em **Apply**.
5. Nos **Logs** da API, esperar a linha `API em http://localhost:10000`.
6. Se o Render acrescentar um sufixo a algum endereço (nome já usado), corrigir `CORS_ORIGINS` e `VITE_API_URL` no `render.yaml` por PR. O Render republica os dois.

### Etapa 3 · Conferir no ar

1. `curl -s https://be-the-hero-ongs-api.onrender.com/health` responde `{"status":"ok"}` (a primeira chamada pode levar 1 min).
2. `curl -s -o /dev/null -w "%{http_code}" https://be-the-hero-ongs-api.onrender.com/ongs` responde 404 (a rota que vazava os IDs não existe).
3. `https://be-the-hero-web.onrender.com` abre o logon com a imagem dos heróis.
4. **Não tenho cadastro**: cadastrar uma ONG fictícia; o ID de 16 caracteres aparece na tela.
5. Entrar com o ID, cadastrar um caso com valor em reais e ver o caso na lista.
6. F5 em `/profile` e em `/incidents/new`: a página continua.
7. `curl -s "https://be-the-hero-ongs-api.onrender.com/incidents?uf=SC"` lista o caso.
8. Excluir o caso no painel e sair.
9. App (opcional): `EXPO_PUBLIC_API_URL=https://be-the-hero-ongs-api.onrender.com` em `mobile/.env`, `npx expo start` e abrir no Expo Go.

### Etapa 4 · Fechar

1. No GitHub, **About → Website**: `https://be-the-hero-web.onrender.com`.
2. Comentar na #15 o resultado dos passos 1 a 3 da Etapa 3, com a data.
3. O agente do próximo ciclo põe o link no README e mede o LCP (critério 7 não se aplica ao N1, mas a medida fica registrada).

## 6. Rodar localmente (sem conta nenhuma)

```bash
cd backend && npm ci && npm run seed && npm run dev   # API em http://localhost:3333, com 2 ONGs e 4 casos fictícios
cd frontend && npm ci && npm run dev                   # painel em http://localhost:5173
```

ID para entrar no painel com a ONG da demonstração: `de0000000000a001`.

## 7. Decisões pendentes (responsável)

- **Histórico do Git com dados de ONGs** (#17): reescrever (`git filter-repo`) ou aceitar o risco.
- **Publicar ou ficar só local** (#15).
- **ID como senha:** o acesso da ONG é só o ID (regra do curso). Trocar por e-mail e senha muda a regra de negócio e só entra com ordem do responsável.
