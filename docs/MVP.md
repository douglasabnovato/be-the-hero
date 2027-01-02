# MVP — be-the-hero

> Revisto em 02/01/2027: os alertas do `node-forge` fecharam e ficam 2 do `glob`; nenhuma situação muda. Antes, em 22/12/2026: o critério 8 cita o run da `master` com os testes de celular (#44); nenhuma situação muda. Antes, em 09/12/2026: 11 alertas abertos no app (eram 5), e2e com 9 no CI da sprint; nenhuma situação muda. Antes, em 07/12/2026: as evidências de CI passam a citar o run da `master` ([run 44526388198](https://github.com/douglasabnovato/be-the-hero/actions/runs/44526388198), 19/11/2026, depois do merge do PR #43; `backend`, `frontend`, `mobile` e `e2e` verdes); nenhuma situação muda (#45). Antes, em 18/11/2026 (ciclo de 18/11/2026: aviso de contatos públicos, seed que recusa banco remoto e versões do Expo no CI; antes, 16/11/2026). Nível: **Estudo (N1)**. Os critérios 5 e 7 não se aplicam ao N1 e saem da conta. Testado no Windows com Node 22 (18/11; Node 24 em 16/11) e no CI (Ubuntu, Node 22), no run 44526388198 da `master` (19/11/2026). Não houve teste com pessoas nem em aparelho real.

**Resumo:** 9 de 10 aplicáveis atendidos

**Finalizado:** não, desde 25/12/2026 — o único critério aplicável que falta é o 9: a #17 (`depende-do-responsavel`) e 2 alertas do `glob` (nº 52, médio, e nº 53, baixo), que pedem a versão 15.0.14 no lock do app. Os 29 do `node-forge` fecharam em 31/12/2026, e os 12 de 26/12/2026 já tinham fechado; os nº 3 e 11, do `minimatch`, saíram por `overrides` ([ADR-06](adr/0006-aceitar-alertas-de-desenvolvimento-do-dependabot.md), adendo).

Antes deste ciclo: a tabela de 09/11 dizia 9 de 10, mas o critério 8 estava "Atende" sem axe dentro do teste Playwright. Conferida contra a régua, eram 8 de 10.

| # | Critério | Como verificar | Situação | Evidência e data |
|---|---|---|---|---|
| 1 | Problema e público claros | Dá para explicar em uma frase | Atende: ONGs divulgam casos que precisam de ajuda, e heróis acham o caso e falam com a ONG. | README e seção "Hipótese", 16/11/2026 |
| 2 | Hipótese a validar | Aposta escrita, com meta | Atende: seção "Hipótese", com meta e "saberemos quando"; sem validação com pessoas. | Seção "Hipótese", 16/11/2026 |
| 3 | Fluxo principal completo | Teste de ponta a ponta no navegador (Playwright) no CI | Atende: no navegador, a ONG se cadastra e vê o ID, entra com ele, cadastra um caso, o caso aparece na lista pública da API filtrada por UF e é excluído com confirmação. A tela do app não foi aberta (sem aparelho). | `npm run test:e2e` em `frontend`: 3 passed, local em 16/11/2026 e no job `e2e` do [run 43803597415](https://github.com/douglasabnovato/be-the-hero/actions/runs/43803597415) (PR #30, commit 4bc4709). Na `master`: [run 44526388198](https://github.com/douglasabnovato/be-the-hero/actions/runs/44526388198) (19/11/2026), job `e2e` verde. |
| 4 | Escopo enxuto | O que não entra está registrado | Atende: seção "Fora do MVP". | 16/11/2026 |
| 5 | Medição de uso | A métrica principal é coletada | Não se aplica (N1). | Decisão 2 do processo |
| 6 | Falhas tratadas | Erro, vazio e carregamento têm resposta | Atende: sem API, o logon mostra "Sem conexão com o servidor"; ID inexistente mostra o erro da API no navegador; lista vazia mostra "Nenhum caso ainda"; botão em "Entrando…" durante a espera; UF inválida devolve 400. | `npm test` em `frontend` (7 passed, com falta de rede e espera) e `npm run test:e2e` (3 passed), run 43803597415, 16/11/2026. Na `master`: [run 44526388198](https://github.com/douglasabnovato/be-the-hero/actions/runs/44526388198) (19/11/2026), job `e2e` verde. |
| 7 | Desempenho aceitável | LCP até 2,5 s no celular | Não se aplica (N1). Fora do ar: `be-the-hero-web.onrender.com` respondeu 404 (`x-render-routing: no-server`). | `curl`, 16/11/2026; #15 |
| 8 | Acessibilidade básica | axe e teclado | Atende: axe (WCAG 2.1 A e AA) sem violações no logon, no cadastro, no novo caso e no perfil com um caso real, em largura de desktop e de celular (projetos `celular`, Pixel 7, 412 px, e `celular-320`, 320 px, a medida do reflow da WCAG 1.4.10, desde 07/12/2026, #44), e em cada uma dessas telas a página não rola para o lado (`scrollWidth` ≤ `clientWidth`); teste de teclado: Tab passa pelo ID, pelo botão e pelo link com contorno de 3 px, e Enter abre o cadastro. O app não tem tema escuro próprio (nenhum `prefers-color-scheme` no CSS), por isso o axe roda só no claro. Não há diálogo próprio para testar Esc (a exclusão usa o `confirm` do navegador). | `frontend/e2e/fluxo.e2e.js`: 3 passed, run 43803597415, 16/11/2026. Conferido que falha: sem o `alt` do logo, `npx playwright test -g "ONG cadastra" --retries=0` acusou `logon: image-alt (1)`, local, 16/11/2026. Na `master`: [run 44526388198](https://github.com/douglasabnovato/be-the-hero/actions/runs/44526388198) (19/11/2026), job `e2e` verde. Celular (#44): `npx playwright test`, 07/12/2026: 9 passed (3 por projeto); na `master`, [run 48615909258](https://github.com/douglasabnovato/be-the-hero/actions/runs/48615909258) (10/12/2026), job `e2e` com 9 passed. Conferido que falha só no celular: `.logon-container{min-width:600px}` acusou "logon: a página rola para o lado em 412 px" (e em 320 px no `celular-320`), e `li{min-width:700px}` no perfil acusou "perfil com caso", local, 07/12/2026. |
| 9 | Segurança e conformidade | `npm audit --omit=dev`, Dependabot, segredos, dados pessoais | Parcial: falta a decisão do responsável na #17 (`depende-do-responsavel`) e a correção de 2 alertas do `glob` (nº 52, médio, e nº 53, baixo), abertos em 31/12/2026, na ferramenta do Expo (`gh api`, 02/01/2027, 12h28: 2 abertos). API e web sem alertas; nenhum segredo no código; testes, seed e README só com dados fictícios; o cadastro avisa que e-mail, WhatsApp e cidade ficam públicos (#34, teste no Vitest); `npm run seed` com `DATABASE_URL` sai antes de migrar (#36). Os 12 alertas de 26/12/2026 fecharam, e os 29 do `node-forge`, que começaram a abrir em 28/12, fecharam em 31/12/2026. Em 25/12/2026: 12 abertos no app, 11 sem decisão (entraram o #16, `semver`, e o #17, `glob`; o GitHub retirou o #8). Em 09/12/2026: 11 abertos no app (`mobile/package-lock.json`): `cross-spawn` (1 crítico e 2 altos), `minimatch` (1 alto e 3 médios), `glob` (2 médios), `ws` (1 alto) e `terser` (1 médio); 10 deles ainda sem decisão (a ADR-06 cobre só o `minimatch` de 16/11; decisão do responsável). Em 16/11/2026 eram 2 abertos e 0 sem decisão: #3 `minimatch` 10.2.6 (médio, via `@expo/fingerprint`) e #1 `deepmerge` 4.3.1 (baixo, via `jest`), os dois na [ADR-06](adr/0006-aceitar-alertas-de-desenvolvimento-do-dependabot.md), porque não entram no bundle do app. | `gh api "repos/douglasabnovato/be-the-hero/dependabot/alerts?state=open&per_page=100"`, 16/11/2026 14h39: 2 abertos (2 na ADR-06, 0 sem decisão). Em `mobile/`: `npx expo export --platform android --source-maps` ok, 886 módulos no bundle e 0 de `minimatch`, `deepmerge` ou `@expo/fingerprint`; `npm audit --omit=dev`: app 3 moderados, todos na cadeia `expo` → `@expo/fingerprint` → `minimatch` (ADR-06) [em 16/11; em 07/12/2026, com o `expo` 57.0.34 do PR #47, o `npm audit --omit=dev` do app dá **14: 1 crítica, 2 altas e 11 moderadas**. A decisão de risco é do responsável; abrir o app no emulador com as versões novas fica [A CONFIRMAR] na #33]; API 0 e web 0, 16/11/2026; #17 |
| 10 | Entrega confiável | CI nos PRs e principal protegida | Atende: o workflow `CI` roda em PR e push para `master` e `developer/**`; a `master` tem o ruleset `principal-protegida` ativo, com PR obrigatório, sem force push nem exclusão e com os jobs `backend`, `frontend`, `mobile` e `e2e` exigidos. | `gh api repos/douglasabnovato/be-the-hero/rulesets/26932502`, 16/11/2026 |
| 11 | Testes dos fluxos críticos | Testes no CI, sem `# skipped` | Atende: API 19 no SQLite (13 do `api.test.js` e 6 da seed) e os 13 do `api.test.js` também no PostgreSQL 16 (a seed só roda no SQLite), web 8, app 3 e ponta a ponta 3 na `master`; na `developer/sprint-2026-12-10`, 9 de ponta a ponta (3 por projeto: `chromium`, `celular` e `celular-320`, #44), no [run 47921729807](https://github.com/douglasabnovato/be-the-hero/actions/runs/47921729807) (07/12/2026, 18h20): API `# pass 19`, `# skipped 0`, web 8, app 3 e e2e 9. O job `mobile` confere as versões do Expo 57 (`npm run check`, #35) e o `backend` abre o binário do `better-sqlite3` (#36). | Local, 18/11/2026: `npm test` em `backend` `# pass 19`, `# skipped 0`; `npm test` em `frontend` 8 passed; `npm run test:e2e` 3 passed; `npm test` em `mobile` 3 passed; `npm run check` em `mobile` "Dependencies are up to date". CI da `master`: [run 44526388198](https://github.com/douglasabnovato/be-the-hero/actions/runs/44526388198), 19/11/2026, com os mesmos números (API 19, web 8, e2e 3, app 3). Antes: run 43803597415, 16/11/2026 |
| 12 | Documentação honesta | README com comandos conferidos | Atende: comandos conferidos com o `package.json` dos três pacotes, inclusive `npm run seed` e `npm run test:e2e`; aviso de estudo; estado e próximos passos; sem link publicado, porque nada responde. | README, 16/11/2026 |

## Hipótese

Acreditamos que uma ONG nova consegue se cadastrar, entrar e publicar um caso em até 3 formulários, sem ajuda, e que o caso aparece na lista pública que o herói consulta no app.

- **Meta:** o percurso cadastro → logon → caso → lista pública completo, com axe sem violações nas 4 telas.
- **Saberemos quando:** o teste de ponta a ponta passar em todo PR (job `e2e`) e uma pessoa de fora repetir o percurso sem ajuda. A primeira parte está feita; a segunda não foi testada.

## Fora do MVP

Doação pelo site, contas de doador, login com e-mail e senha (o acesso pelo ID é regra do curso) e publicação nas lojas.

## Neste ciclo (18/11/2026)

Aviso no cadastro de que os contatos da ONG ficam públicos (#34); `npm run seed` recusa `DATABASE_URL` antes de migrar e o CI abre o binário do `better-sqlite3` (#36); `npm run check` no job `mobile`, com `expo` e `expo-constants` em dia dentro do SDK 57 (#35). Critérios sem mudança de situação.

## Ciclo anterior (16/11/2026)

axe e teclado dentro do Playwright (#24); seed de demonstração e dados só fictícios nos testes (#29); `npm ci` da API no Windows sem compilar (#22); testes da API também no PostgreSQL no CI; nome livre para a API no `render.yaml`; dependências em dia (patch e minor). PR #30.

## Histórico

- 02/01/2027, 12h28: 2 alertas abertos do Dependabot, do `glob` do app (nº 52 e 53), que pedem a 15.0.14. Os 29 do `node-forge` fecharam em 31/12/2026. Critério 9: segue Parcial. Resumo (9 de 10) e Finalizado (não) sem mudança.
- 31/12/2026, 01h30: 29 alertas abertos do Dependabot, todos do `node-forge` do app, que pedem a 1.5.0. O GitHub abriu mais depois da publicação de 30/12. Critério 9: segue Parcial.
- 29/12/2026, 00h19: 5 alertas abertos do Dependabot; 3 são do `node-forge` (nº 23 a 25), abertos em 28/12. Esta versão corrige os outros 2. Critério 9: segue Parcial, agora também pelo `node-forge`.
- 27/12/2026: a ADR-06 passa de "Aceita" para "À espera do aceite do responsável". Nenhum critério muda. No mesmo dia, o `overrides` do `minimatch` 11 no `@expo/fingerprint` corrige os nº 3 e 11; o critério 9 segue Parcial só pela #17.
- 26/12/2026: o lock desta versão corrige 10 dos 12 alertas abertos; ficam o nº 3 (ADR-06) e o nº 11. Nenhum critério muda.
- 25/12/2026, 21h20: correções compatíveis nos 3 `package-lock.json`, só na branch de trabalho; os alertas só fecham quando isso chegar à `master`. Nenhum critério muda.
- 25/12/2026: 12 alertas abertos no app, 11 sem ADR. Resumo segue 9 de 10, porque o 9 já era Parcial. Finalizado de "sim" para "não": alerta sem decisão não fecha o MVP, a mesma régua dos outros projetos.
- 22/12/2026: critério 8 com o run da `master` que já tem os projetos de celular (48615909258, 10/12/2026; #44). Situações, Resumo (9 de 10) e Finalizado sem mudança.
- 09/12/2026: auditoria contra o código e o GitHub, sem mudar a contagem (9 de 10) nem o Finalizado. Critério 9: 11 alertas abertos no app (eram 5), 10 sem ADR (a ADR-06 cobre só o #3), 1 crítico e 4 altos; a decisão é do responsável. Critério 11 com o [run 47921729807](https://github.com/douglasabnovato/be-the-hero/actions/runs/47921729807) da sprint (e2e 9).
- 07/12/2026: as evidências de CI dos critérios 3, 6, 8 e 11 citam o run da `master` (44526388198, 19/11/2026); situações, Resumo (9 de 10) e Finalizado (sim) sem mudança (#45).
- 18/11/2026: critérios 9 e 11 com evidência nova (#34, #35, #36). Situações, Resumo (9 de 10) e Finalizado (sim) sem mudança.
- 16/11/2026, 14h39: a ADR-06 registra os 2 alertas do app, que não chegam à produção, pela ordem do responsável. O critério 9 segue Parcial, agora só pelo #17 (`depende-do-responsavel`); Resumo segue 9 de 10; Finalizado de "não" para "sim".
- 16/11/2026, 12h01: o responsável ligou os alertas do Dependabot. Os 2 abertos (app móvel, Expo 57, não congelado) não têm correção sem versão maior (#38). O critério 9 segue Parcial; o motivo deixou de ser o 403, e o Finalizado passou de "sim" para "não".

### Tabela de 09/11/2026 (ciclo de 07/11/2026): declarava 9 de 10; conferida em 16/11, eram 8 de 10

| # | Critério | Situação | Evidência e data |
|---|---|---|---|
| 1 | Problema e público claros | Atende | README, 09/11/2026 |
| 2 | Hipótese a validar | Atende (sem "saberemos quando") | Seção "Hipótese", 09/11/2026 |
| 3 | Fluxo principal completo | Atende | `npm run test:e2e`: 2 passed, 09/11/2026 |
| 4 | Escopo enxuto | Atende | 09/11/2026 |
| 5 | Medição de uso | Não se aplica (N1) | Decisão 2 do processo |
| 6 | Falhas tratadas | Atende | `npm test` (5) e `npm run test:e2e` (2), 09/11/2026 |
| 7 | Desempenho aceitável | Não se aplica (N1) | `curl`, 09/11/2026 |
| 8 | Acessibilidade básica | Declarado "Atende", mas o axe era manual (02/11/2026), fora do Playwright: Parcial pela régua | Ciclo de 02/11/2026 |
| 9 | Segurança e conformidade | Parcial | #17 |
| 10 | Entrega confiável | Atende desde 10/11/2026 | ruleset `principal-protegida`; #16 |
| 11 | Testes dos fluxos críticos | Atende | API 13, web 5, app 3, e2e 2, 09/11/2026 |
| 12 | Documentação honesta | Atende | README, 09/11/2026 |

### Tabela de 06/11/2026 (ciclo de 03/11/2026): 7 de 10 aplicáveis atendidos

| # | Critério | Como verificar | Situação | Evidência e data |
|---|---|---|---|---|
| 1 | Problema e público claros | Dá para explicar em uma frase | Atende: ONGs divulgam casos e recebem contato de quem quer ajudar. | README, 06/11/2026 |
| 2 | Hipótese a validar | Existe uma aposta escrita, com meta | Atende: proposta na seção 2; sem validação com pessoas. | Seção 2 |
| 3 | Fluxo principal completo | Uma pessoa conclui sem ajuda | Parcial: no navegador, sem API, logon e cadastro abriram. O fluxo com banco só é coberto pelos testes da API no CI. | #19 |
| 4 | Escopo enxuto | O que não entra está registrado | Atende: seção 3. | 06/11/2026 |
| 5 | Medição de uso | A métrica principal é coletada | Não se aplica (N1). | Decisão 2 do processo |
| 6 | Falhas tratadas | Erro, vazio e carregamento têm resposta clara | Atende: sem API, o logon mostra "Sem conexão com o servidor"; erros da API em português; UF inválida no filtro devolve 400. | `frontend/src/__tests__`, `backend/tests/api.test.js`, 06/11/2026 |
| 7 | Desempenho aceitável | LCP de até 2,5 s no celular | Não se aplica (N1). O painel respondeu 404 em 06/11/2026. | #15 |
| 8 | Acessibilidade básica | axe e teclado | Atende: axe sem violações em 2 telas; foco visível; sem rolagem em 375 px. | Ciclo de 02/11/2026 |
| 9 | Segurança e conformidade | Riscos decididos | Parcial: bancos com e-mail e WhatsApp fora do Git desde 02/11, mas no histórico; alertas do Dependabot desligados (API 403). | #17 |
| 10 | Entrega confiável | CI verde antes de entrar na principal | Parcial: CI roda em PR e push para `master` e `developer/**`, mas a `master` não tem proteção. | #16 |
| 11 | Testes dos fluxos críticos | Testes automatizados no CI | Atende: 14 testes da API (SQLite no CI), 5 no web, testes do app. | CI do #14, 06/11/2026 |
| 12 | Documentação honesta | O README ensina a rodar | Atende: comandos conferidos com o `package.json`; link da API de outro projeto retirado; seção de estado e próximos passos. | README, 06/11/2026 |

