# Avaliação — be-the-hero

> **Registro histórico, de 30/10/2026.** Descreve o projeto naquela data; o que mudou depois não está aqui. O estado de hoje está em [MVP.md](MVP.md).

> Data: 30/10/2026 · Base: `dedd929`. Teste automático em cópia limpa, no Windows com Node 24; links testados uma vez.

## Execução

| Parte | Instalação | Testes | Build |
|---|---|---|---|
| `backend` | falha | não há | não há |
| `frontend` | passa | falha | falha |
| `mobile` | passa | não há | não há |

Falhas de instalação de módulos nativos podem ser próprias do Node 24 no Windows. O CI do PR, com Node 22 no Linux, é a referência.

## Publicação

| Endereço citado no README | Situação |
|---|---|
| https://be-the-hero-api.onrender.com/health | **sem resposta** |
| https://be-the-hero-web.onrender.com | **404** |

## Limites

O código e as telas não foram revisados um a um. Um endereço que responde não prova que a aplicação funciona, e um servidor gratuito pode estar dormindo.

## Revisão de 31/10/2026

Cada endereço foi testado duas vezes, com intervalo de 2 minutos, para dar tempo a um servidor gratuito acordar.

| Endereço | 1º teste | 2º teste | Decisão |
|---|---|---|---|
| https://be-the-hero-web.onrender.com | 404 | 404 | Retirado do README |
| https://be-the-hero-api.onrender.com/health | TimeoutError | 200 | Mantido |

> **Correção de 06/11/2026:** o 200 vinha de outro projeto. O endereço serve uma página "API do projeto Be The Hero" com link para `paulloclara/be-the-hero`, e não a nossa API. O link saiu do README; decisão na #15.

As instruções de execução do README foram conferidas com os scripts do `package.json`. Os comandos não foram executados nesta revisão; o CI cobre instalação, testes e build onde existe.
