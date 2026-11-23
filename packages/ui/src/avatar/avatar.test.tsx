import { fireEvent, render, screen } from "@testing-library/react";
import { expectNoA11yViolations } from "../test/a11y";
import { Avatar, AvatarGroup } from "./avatar";

describe("Avatar", () => {
  it("sem imagem mostra as iniciais do primeiro e do último nome", () => {
    render(<Avatar name="Ana Maria Souza" />);
    const avatar = screen.getByRole("img", { name: "Ana Maria Souza" });
    expect(avatar.textContent).toBe("AS");
    expect(avatar.querySelector("img")).toBeNull();
  });

  it("nome de uma palavra só vira uma inicial", () => {
    render(<Avatar name="ana" />);
    expect(screen.getByRole("img", { name: "ana" }).textContent).toBe("A");
  });

  it("com imagem mostra a imagem, mantendo o nome acessível", () => {
    render(<Avatar name="Ana Souza" src="/ana.png" />);
    const avatar = screen.getByRole("img", { name: "Ana Souza" });
    expect(avatar.querySelector("img")?.getAttribute("src")).toBe("/ana.png");
    expect(avatar.textContent).toBe("");
  });

  it("quando a imagem falha, cai nas iniciais e tenta de novo se o src mudar", () => {
    const { rerender } = render(<Avatar name="Ana Souza" src="/quebrada.png" />);
    const avatar = screen.getByRole("img", { name: "Ana Souza" });
    fireEvent.error(avatar.querySelector("img") as HTMLImageElement);
    expect(avatar.querySelector("img")).toBeNull();
    expect(avatar.textContent).toBe("AS");

    rerender(<Avatar name="Ana Souza" src="/nova.png" />);
    expect(avatar.querySelector("img")?.getAttribute("src")).toBe("/nova.png");
  });

  it("aceita fallback próprio e tamanho", () => {
    render(<Avatar name="Empresa" fallback="E!" size="lg" />);
    const avatar = screen.getByRole("img", { name: "Empresa" });
    expect(avatar.textContent).toBe("E!");
    expect(avatar.dataset.size).toBe("lg");
  });
});

describe("AvatarGroup", () => {
  const pessoas = ["Ana Souza", "Bruno Lima", "Carla Dias", "Diego Reis"];

  it("limita a quantidade e mostra +N com nome acessível", () => {
    render(
      <AvatarGroup max={2} aria-label="Participantes">
        {pessoas.map((nome) => (
          <Avatar key={nome} name={nome} />
        ))}
      </AvatarGroup>,
    );
    const grupo = screen.getByRole("group", { name: "Participantes" });
    expect(screen.getAllByRole("img").map((el) => el.getAttribute("aria-label"))).toEqual(["Ana Souza", "Bruno Lima", "mais 2"]);
    expect(grupo.textContent).toBe("ASBL+2");
  });

  it("sem max ou com max suficiente não mostra +N", () => {
    render(
      <AvatarGroup max={4}>
        {pessoas.map((nome) => (
          <Avatar key={nome} name={nome} />
        ))}
      </AvatarGroup>,
    );
    expect(screen.getAllByRole("img")).toHaveLength(4);
  });

  it("passa o tamanho aos avatares, que ainda podem sobrescrever", () => {
    render(
      <AvatarGroup size="sm" max={2} overflowLabel={(n) => `e outras ${n} pessoas`}>
        <Avatar name="Ana Souza" />
        <Avatar name="Bruno Lima" size="lg" />
        <Avatar name="Carla Dias" />
      </AvatarGroup>,
    );
    expect(screen.getByRole("img", { name: "Ana Souza" }).dataset.size).toBe("sm");
    expect(screen.getByRole("img", { name: "Bruno Lima" }).dataset.size).toBe("lg");
    expect(screen.getByRole("img", { name: "e outras 1 pessoas" }).dataset.size).toBe("sm");
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <AvatarGroup max={2} aria-label="Participantes">
        <Avatar name="Ana Souza" src="/ana.png" />
        <Avatar name="Bruno Lima" />
        <Avatar name="Carla Dias" />
      </AvatarGroup>,
    );
    await expectNoA11yViolations(container);
  });
});
