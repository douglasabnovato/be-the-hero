> **Projeto de estudo (N1)**, da Semana OmniStack 11. **Ainda fora do ar**: para ver, rode no computador (seção "Como executar"). A publicação espera decisão ([#15](https://github.com/douglasabnovato/be-the-hero/issues/15)).

Critérios, testes e medições: [docs/MVP.md](docs/MVP.md). O que falta: [issues abertas](https://github.com/douglasabnovato/be-the-hero/issues). Ciclos anteriores: [docs/HISTORICO.md](docs/HISTORICO.md). O roteiro do curso, item a item, também está no histórico.

## Be The Hero

<p align="center">
  <img alt="Entrada no computador: o logotipo, o campo Seu ID, o botão Entrar, o link Não tenho cadastro e a ilustração de cinco pessoas abraçadas" src="./docs/imagens/tela-computador-2026-12-26.png" width="620">
  <img alt="A entrada no celular, com o campo Seu ID e o botão Entrar" src="./docs/imagens/tela-celular-2026-12-26.png" width="190">
</p>
<p align="center"><sub>Capturas de 26/12/2026, da versão deste README rodando no computador, em 1366 px e 375 px.</sub></p>

### Projeto

ONGs cadastram casos que precisam de ajuda, e quem quer ajudar encontra o caso e fala com a ONG.

#### Tecnologias e Ferramentas

- Front-end: Reactjs, HTML, CSS, Javascript, Google Fonts, Link, Axios
- Back-end: Nodejs, Express, SQLite, Insomnia. Knex, crypto, Join, Cors,  Migration, Routes, Nodemon

---

#### Versão 2.0 (revisão de qualidade)

- [x] Removida a rota `GET /ongs`, que devolvia o ID de acesso (a "senha") de todas as ONGs
- [x] ID de acesso com 16 caracteres (antes 8), limite de tentativas e sessão com token
- [x] Excluir caso inexistente não derruba mais a API; só a ONG dona exclui
- [x] Validação em português, valores em reais e WhatsApp normalizados
- [x] PostgreSQL em produção (Neon, gratuito) e SQLite no desenvolvimento, com as mesmas migrações
- [x] Web em Vite 8 + React 18 (ID exibido na tela, sem `alert()`), acessível e responsivo
- [x] App em Expo SDK 57 (antes não compilava: erro de sintaxe no estilo e texto fora de `<Text>`)
- [x] Testes automatizados: 19 na API no SQLite (13 deles também no PostgreSQL), 8 no web, 3 no app e 9 de ponta a ponta no navegador, com 3 larguras, na `master` desde 10/12/2026

Detalhes em [docs/ANALISE.md](docs/ANALISE.md), [docs/ARQUITETURA.md](docs/ARQUITETURA.md), [docs/PLANO-DE-ACAO.md](docs/PLANO-DE-ACAO.md) e [docs/DEPLOY.md](docs/DEPLOY.md).

#### Como executar

```bash
# API (http://localhost:3333): SQLite local, sem configurar banco
cd backend && cp .env.example .env && npm ci
npm run seed   # opcional: 2 ONGs e 4 casos fictícios; entre no painel com o ID de0000000000a001 (recusa rodar com DATABASE_URL)
npm run dev
npm test       # 19 testes no SQLite (com TEST_DATABASE_URL=postgres://..., os 13 do api.test.js rodam no PostgreSQL)

# Web (http://localhost:5173)
cd ../frontend && cp .env.example .env && npm ci && npm run dev
npm test       # 8 testes
npx playwright install chromium && npm run test:e2e   # fluxo principal no navegador, com axe e teclado; sobe a API (porta 3343) e o web (5183) sozinho

# App (Expo Go no celular)
cd ../mobile && cp .env.example .env && npm ci && npx expo start
npm test       # 3 testes e a conferência do fingerprint do Expo
npm run check  # versões conferidas contra o Expo 57 (também no CI)
```

No Windows com Node 24, `npm ci` na API já funciona sem as ferramentas de C++: o `better-sqlite3` 13.2 traz binário pronto, e o `backend/.npmrc` (`ignore-scripts=true`) impede o npm de tentar compilar (#22).

#### Publicação

- Fora do ar. Em 07/12/2026, `https://be-the-hero-web.onrender.com` e `https://be-the-hero-ongs-api.onrender.com` responderam 404 (nenhum serviço com esses nomes), como em 16/11/2026. O endereço antigo da API, `be-the-hero-api.onrender.com`, já respondeu com a API de outro projeto (16/11) e não respondeu em 20 s em 07/12; por isso o `render.yaml` usa `be-the-hero-ongs-api`. Para ver o projeto, rode localmente. Decisão na #15.
- Hospedagem prevista: Render (API + site estático no mesmo `render.yaml`) com PostgreSQL no Neon, publicada a cada push na `master`. O app usa a API publicada via `EXPO_PUBLIC_API_URL`.
- Passo a passo: [docs/DEPLOY.md](docs/DEPLOY.md).
