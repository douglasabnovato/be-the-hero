/* No PostgreSQL, a descrição cabia em 255 letras e o valor ia até 999.999,99, menos do que a API aceita (1000 letras e 1.000.000): o cadastro dava erro 500. O SQLite não aplica esses limites, por isso só o PostgreSQL muda */
const noPostgres = (knex) => knex.client.config.client === "pg";

exports.up = async function up(knex) {
  if (!noPostgres(knex)) return;
  await knex.schema.alterTable("incidents", (table) => {
    table.text("description").notNullable().alter();
    table.decimal("value", 12, 2).notNullable().alter();
  });
};

/* Não volta atrás: encolher as colunas perderia dados ou falharia, e a coluna maior não atrapalha a versão anterior */
exports.down = async function down() {};
/* Fim de 20261226100000_descricao_e_valor.js */
