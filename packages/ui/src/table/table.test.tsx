import { render, screen } from "@testing-library/react";
import { expectNoA11yViolations } from "../test/a11y";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table";

function Exemplo() {
  return (
    <Table label="Pedidos">
      <TableHeader>
        <TableRow>
          <TableHead>Pedido</TableHead>
          <TableHead align="end">Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>#1042</TableCell>
          <TableCell align="end">R$ 189,90</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

describe("Table", () => {
  it("renderiza tabela semântica dentro de uma região rolável, nomeada e focável", () => {
    render(<Exemplo />);
    const region = screen.getByRole("region", { name: "Pedidos" });
    expect(region.tabIndex).toBe(0);
    expect(screen.getAllByRole("columnheader").map((th) => th.getAttribute("scope"))).toEqual(["col", "col"]);
    expect(screen.getByRole("cell", { name: "R$ 189,90" }).dataset.align).toBe("end");
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(<Exemplo />);
    await expectNoA11yViolations(container);
  });
});
