import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { Input } from "./input";

describe("Input", () => {
  it("aceita digitação e encaminha a ref ao input nativo", async () => {
    const ref = createRef<HTMLInputElement>();
    render(<Input ref={ref} aria-label="Nome" />);
    await userEvent.type(screen.getByLabelText("Nome"), "Ana");
    expect(ref.current?.value).toBe("Ana");
  });

  it("marca inválido com a prop invalid", () => {
    render(<Input aria-label="Nome" invalid />);
    expect(screen.getByLabelText("Nome").getAttribute("aria-invalid")).toBe("true");
  });

  it("desabilitado não aceita digitação", async () => {
    render(<Input aria-label="Nome" disabled />);
    await userEvent.type(screen.getByLabelText("Nome"), "Ana");
    expect((screen.getByLabelText("Nome") as HTMLInputElement).value).toBe("");
  });
});
