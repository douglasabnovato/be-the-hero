/* Testes do painel: cadastro mostra o ID, logon, perfil com exclusão, erros da API, falta de rede e espera */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, cleanup, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "../App";

let routes;
beforeEach(() => {
  cleanup();
  localStorage.clear();
  routes = {};
  globalThis.fetch = vi.fn(async (url, opts = {}) => {
    const [status, body] = routes[`${opts.method || "GET"} ${new URL(url).pathname}`] || [404, { errors: ["Rota não encontrada."] }];
    return { ok: status < 400, status, json: async () => body };
  });
});

/* Renderiza em uma rota */
const renderAt = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);

describe("cadastro e logon", () => {
  it("cadastro exibe o ID na tela em vez de alert()", async () => {
    routes["POST /ongs"] = [201, { id: "a1b2c3d4e5f60718" }];
    renderAt("/register");
    await userEvent.type(screen.getByLabelText("Nome da ONG"), "ONG Patas Fictícias");
    await userEvent.click(screen.getByRole("button", { name: "Cadastrar" }));
    expect(await screen.findByText("a1b2c3d4e5f60718")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Copiar ID" })).toBeTruthy();
  });

  it("se não der para copiar o ID, a tela avisa", async () => {
    routes["POST /ongs"] = [201, { id: "a1b2c3d4e5f60718" }];
    const usuario = userEvent.setup();
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("sem permissão"));
    renderAt("/register");
    await usuario.click(screen.getByRole("button", { name: "Cadastrar" }));
    await usuario.click(await screen.findByRole("button", { name: "Copiar ID" }));
    expect((await screen.findByRole("alert")).textContent).toBe("Não foi possível copiar. Selecione o ID acima e copie.");
  });

  it("cadastro avisa que os contatos da ONG ficam públicos (#34)", () => {
    renderAt("/register");
    const aviso = screen.getByText("E-mail, WhatsApp e cidade ficam visíveis para quem quiser ajudar nos casos da ONG.");
    expect(aviso.closest("form").getAttribute("aria-describedby")).toBe(aviso.id);
  });

  it("erros de validação da API aparecem no formulário", async () => {
    routes["POST /ongs"] = [400, { errors: ["UF inválida."] }];
    renderAt("/register");
    await userEvent.click(screen.getByRole("button", { name: "Cadastrar" }));
    expect((await screen.findByRole("alert")).textContent).toBe("UF inválida.");
  });

  it("logon guarda o token e abre o perfil", async () => {
    routes["POST /sessions"] = [200, { name: "ONG Patas Fictícias", token: "t" }];
    routes["GET /profile"] = [200, []];
    renderAt("/");
    await userEvent.type(screen.getByLabelText("ID da ONG"), "a1b2c3d4e5f60718");
    await userEvent.click(screen.getByRole("button", { name: "Entrar" }));
    expect(await screen.findByText("Boas-vindas, ONG Patas Fictícias.")).toBeTruthy();
    expect(screen.getByText(/Nenhum caso ainda/)).toBeTruthy();
  });

  it("sem rede, o logon avisa e libera o botão de novo", async () => {
    globalThis.fetch = vi.fn(async () => { throw new TypeError("Failed to fetch"); });
    renderAt("/");
    await userEvent.type(screen.getByLabelText("ID da ONG"), "a1b2c3d4e5f60718");
    await userEvent.click(screen.getByRole("button", { name: "Entrar" }));
    expect((await screen.findByRole("alert")).textContent).toBe("Sem conexão com o servidor. Tente novamente.");
    expect(screen.getByRole("button", { name: "Entrar" }).disabled).toBe(false);
  });

  it("durante a espera, o botão mostra Entrando… e fica desligado", async () => {
    let responder;
    globalThis.fetch = vi.fn(() => new Promise((resolve) => { responder = resolve; }));
    renderAt("/");
    await userEvent.type(screen.getByLabelText("ID da ONG"), "a1b2c3d4e5f60718");
    await userEvent.click(screen.getByRole("button", { name: "Entrar" }));
    const botao = await screen.findByRole("button", { name: "Entrando…" });
    expect(botao.disabled).toBe(true);
    responder({ ok: false, status: 400, json: async () => ({ errors: ["ID inválido."] }) });
    expect((await screen.findByRole("alert")).textContent).toBe("ID inválido.");
  });

  it("perfil sem sessão volta ao logon", () => {
    renderAt("/profile");
    expect(screen.getByRole("heading", { name: "Faça seu logon" })).toBeTruthy();
  });
});

describe("perfil", () => {
  beforeEach(() => localStorage.setItem("bethehero.session", JSON.stringify({ name: "ONG Patas Fictícias", token: "t" })));

  it("lista casos com valor em reais e exclui após confirmar", async () => {
    routes["GET /profile"] = [200, [{ id: 7, title: "Cadelinha", description: "Cirurgia", value: 1234.5 }]];
    routes["DELETE /incidents/7"] = [204, null];
    vi.spyOn(window, "confirm").mockReturnValue(true);
    renderAt("/profile");
    const item = (await screen.findByText("Cadelinha")).closest("li");
    expect(item.textContent).toMatch(/R\$\s?1\.234,50/);
    await userEvent.click(within(item).getByRole("button", { name: "Excluir o caso Cadelinha" }));
    expect(screen.queryByText("Cadelinha")).toBeNull();
    expect(screen.getByRole("status").textContent).toBe("Caso excluído.");
  });

  it("sessão vencida ao excluir volta ao logon com o motivo", async () => {
    routes["GET /profile"] = [200, [{ id: 7, title: "Cadelinha", description: "Cirurgia", value: 10 }]];
    routes["DELETE /incidents/7"] = [401, { errors: ["Sessão expirada. Entre novamente com o ID da ONG."] }];
    vi.spyOn(window, "confirm").mockReturnValue(true);
    renderAt("/profile");
    await userEvent.click(await screen.findByRole("button", { name: "Excluir o caso Cadelinha" }));
    expect(await screen.findByRole("heading", { name: "Faça seu logon" })).toBeTruthy();
    expect(screen.getByRole("alert").textContent).toBe("Sessão expirada. Entre novamente com o ID da ONG.");
  });

  it("sem rede, o perfil oferece tentar de novo e carrega", async () => {
    const responder = globalThis.fetch;
    globalThis.fetch = vi.fn(async () => { throw new TypeError("Failed to fetch"); });
    renderAt("/profile");
    const botao = await screen.findByRole("button", { name: "Tentar de novo" });
    routes["GET /profile"] = [200, []];
    globalThis.fetch = responder;
    await userEvent.click(botao);
    expect(await screen.findByText(/Nenhum caso ainda/)).toBeTruthy();
    expect(screen.queryByRole("alert")).toBeNull();
  });
});
/* Fim de app.test.jsx */
