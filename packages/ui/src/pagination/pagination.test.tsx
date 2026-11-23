import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectNoA11yViolations } from "../test/a11y";
import { Pagination, pageRange } from "./pagination";

describe("pageRange", () => {
  it("mostra tudo quando cabem", () => {
    expect(pageRange(1, 5)).toEqual([1, 2, 3, 4, 5]);
    expect(pageRange(1, 1)).toEqual([1]);
  });
  it("usa reticências só para saltos de mais de uma página", () => {
    expect(pageRange(1, 12)).toEqual([1, 2, "…", 12]);
    expect(pageRange(6, 12)).toEqual([1, "…", 5, 6, 7, "…", 12]);
    expect(pageRange(12, 12)).toEqual([1, "…", 11, 12]);
    expect(pageRange(4, 12)).toEqual([1, 2, 3, 4, 5, "…", 12]);
    expect(pageRange(3, 12)).toEqual([1, 2, 3, 4, "…", 12]);
  });
  it("respeita o número de vizinhas", () => {
    expect(pageRange(6, 12, 2)).toEqual([1, "…", 4, 5, 6, 7, 8, "…", 12]);
  });
});

describe("Pagination", () => {
  it("marca a página atual, desabilita os extremos e avisa a troca", async () => {
    const onPageChange = vi.fn();
    render(<Pagination page={1} pageCount={12} onPageChange={onPageChange} />);
    expect(screen.getByRole("button", { name: "Página 1" }).getAttribute("aria-current")).toBe("page");
    expect((screen.getByRole("button", { name: "Página anterior" }) as HTMLButtonElement).disabled).toBe(true);
    await userEvent.click(screen.getByRole("button", { name: "Próxima página" }));
    await userEvent.click(screen.getByRole("button", { name: "Página 12" }));
    expect(onPageChange.mock.calls.map((c) => c[0])).toEqual([2, 12]);
  });

  it("some quando só há uma página", () => {
    const { container } = render(<Pagination page={1} pageCount={1} onPageChange={() => {}} />);
    expect(container.innerHTML).toBe("");
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(<Pagination page={6} pageCount={12} onPageChange={() => {}} />);
    await expectNoA11yViolations(container);
  });
});
