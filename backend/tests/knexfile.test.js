/* A conexão com o PostgreSQL confere o certificado, venha o endereço com sslmode ou sem */
const test = require("node:test");
const assert = require("node:assert/strict");
const { Client } = require("pg");
const { knexConfig } = require("../knexfile");

/* Devolve o ssl que o pg usa de verdade: o que vem no endereço vence o que está no código. Não abre conexão */
function sslUsado(endereco, extra = {}) {
  return new Client(knexConfig({ DATABASE_URL: endereco, ...extra }).connection).connectionParameters.ssl;
}

const base = "postgresql://usuario:senha@banco.invalid/app";

test("endereço sem sslmode: exige TLS e confere o certificado", () => {
  assert.equal(sslUsado(base).rejectUnauthorized, true);
});

test("endereço como o Neon entrega: continua conferindo o certificado", () => {
  const ssl = sslUsado(`${base}?sslmode=require&channel_binding=require`);
  assert.ok(ssl, "a conexão ficou sem TLS");
  assert.notEqual(ssl.rejectUnauthorized, false);
});

test("endereço com sslmode=verify-full, como o guia pede: confere o certificado", () => {
  const ssl = sslUsado(`${base}?sslmode=verify-full&channel_binding=require`);
  assert.ok(ssl, "a conexão ficou sem TLS");
  assert.notEqual(ssl.rejectUnauthorized, false);
});

test("DATABASE_SSL=false desliga o TLS, para o PostgreSQL local e o do CI", () => {
  assert.equal(sslUsado(base, { DATABASE_SSL: "false" }), false);
});
/* Fim de knexfile.test.js */
