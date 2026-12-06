import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectNoA11yViolations } from "../test/a11y";
import { GroupedList, GroupedListItem, GroupedListSection } from "./grouped-list";

const icone = <svg viewBox="0 0 16 16" />;

function Exemplo({ onSalas = () => {} }: { onSalas?: () => void }) {
  return (
    <GroupedList>
      <GroupedListSection title="Culto" footer="Etiquetas e auditoria completa ficam no computador.">
        <GroupedListItem icon={icone} onClick={onSalas} description="Capacidade e faixa etária">
          Salas
        </GroupedListItem>
        <GroupedListItem icon={icone} meta="3">
          Reuniões
        </GroupedListItem>
        <GroupedListItem render={<a href="#etiquetas" />} chevron={false}>
          Etiquetas
        </GroupedListItem>
      </GroupedListSection>
    </GroupedList>
  );
}

describe("GroupedList", () => {
  it("monta seção nomeada pelo título, com as linhas numa lista", () => {
    render(<Exemplo />);
    const secao = screen.getByRole("region", { name: "Culto" });
    expect(secao.dataset.slot).toBe("grouped-list-section");
    expect(screen.getByRole("heading", { level: 2, name: "Culto" })).toBeTruthy();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByText("Etiquetas e auditoria completa ficam no computador.")).toBeTruthy();
  });

  it("linha é botão por padrão e chama o toque", async () => {
    const onSalas = vi.fn();
    render(<Exemplo onSalas={onSalas} />);
    const salas = screen.getByRole("button", { name: /Salas/ });
    expect(salas.getAttribute("type")).toBe("button");
    await userEvent.click(salas);
    expect(onSalas).toHaveBeenCalledOnce();
  });

  it("o valor à direita entra no nome lido", () => {
    render(<Exemplo />);
    expect(screen.getByRole("button", { name: "Reuniões 3" })).toBeTruthy();
  });

  it("com render vira link, sem type de botão", () => {
    render(<Exemplo />);
    const link = screen.getByRole("link", { name: "Etiquetas" });
    expect(link.getAttribute("href")).toBe("#etiquetas");
    expect(link.hasAttribute("type")).toBe(false);
  });

  it("aceita outro nível de título e seção sem título", () => {
    render(
      <GroupedList>
        <GroupedListSection title="Pessoas" headingLevel={3}>
          <GroupedListItem>Famílias</GroupedListItem>
        </GroupedListSection>
        <GroupedListSection>
          <GroupedListItem>Sair</GroupedListItem>
        </GroupedListSection>
      </GroupedList>,
    );
    expect(screen.getByRole("heading", { level: 3, name: "Pessoas" })).toBeTruthy();
    expect(screen.getAllByRole("list")).toHaveLength(2);
  });

  it("linha desabilitada não chama o toque", async () => {
    const onClick = vi.fn();
    render(
      <GroupedList>
        <GroupedListSection title="Controle">
          <GroupedListItem disabled onClick={onClick}>
            Auditoria
          </GroupedListItem>
        </GroupedListSection>
      </GroupedList>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Auditoria" }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("teclado: Tab passa pelas linhas na ordem, Enter e Espaço tocam o botão, Enter abre o link", async () => {
    const onSalas = vi.fn();
    const onReunioes = vi.fn();
    const onEtiquetas = vi.fn((e: { preventDefault: () => void }) => e.preventDefault());
    render(
      <GroupedList>
        <GroupedListSection title="Culto">
          <GroupedListItem onClick={onSalas}>Salas</GroupedListItem>
          <GroupedListItem onClick={onReunioes}>Reuniões</GroupedListItem>
          <GroupedListItem render={<a href="#etiquetas" />} onClick={onEtiquetas}>
            Etiquetas
          </GroupedListItem>
        </GroupedListSection>
      </GroupedList>,
    );
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Salas" }));
    await userEvent.keyboard("{Enter}");
    expect(onSalas).toHaveBeenCalledOnce();
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Reuniões" }));
    await userEvent.keyboard(" ");
    expect(onReunioes).toHaveBeenCalledOnce();
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "Etiquetas" }));
    await userEvent.keyboard("{Enter}");
    expect(onEtiquetas).toHaveBeenCalledOnce();
  });

  it("link desabilitado não navega: sem href, fora do Tab, sem clique e anunciado como indisponível", async () => {
    const onClick = vi.fn();
    render(
      <GroupedList>
        <GroupedListSection title="Controle">
          <GroupedListItem>Salas</GroupedListItem>
          <GroupedListItem render={<a href="#auditoria" />} disabled onClick={onClick}>
            Auditoria
          </GroupedListItem>
          <GroupedListItem>Sair</GroupedListItem>
        </GroupedListSection>
      </GroupedList>,
    );
    const link = screen.getByRole("link", { name: "Auditoria" });
    expect(link.getAttribute("aria-disabled")).toBe("true");
    expect(link.hasAttribute("href")).toBe(false);
    expect(link.hasAttribute("disabled")).toBe(false);
    await userEvent.click(link);
    expect(onClick).not.toHaveBeenCalled();
    expect(window.location.hash).not.toBe("#auditoria");
    await userEvent.tab();
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Sair" }));
  });

  it("botão desabilitado fica fora do Tab", async () => {
    render(
      <GroupedList>
        <GroupedListSection title="Controle">
          <GroupedListItem disabled>Auditoria</GroupedListItem>
          <GroupedListItem>Sair</GroupedListItem>
        </GroupedListSection>
      </GroupedList>,
    );
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Sair" }));
  });

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(<Exemplo />);
    await expectNoA11yViolations(container);
  });

  it("link desabilitado não tem violações de acessibilidade", async () => {
    const { container } = render(
      <GroupedList>
        <GroupedListSection title="Controle">
          <GroupedListItem render={<a href="#auditoria" />} disabled>
            Auditoria
          </GroupedListItem>
        </GroupedListSection>
      </GroupedList>,
    );
    await expectNoA11yViolations(container);
  });
});
