import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { type ComponentProps, createRef } from "react";
import { expectNoA11yViolations } from "../test/a11y";
import { Link } from "./link";

function RouterLink({ to, ...props }: { to: string } & Omit<ComponentProps<"a">, "href">) {
  return <a href={`/app${to}`} data-router="" {...props} />;
}

describe("Link", () => {
  it("é um link nativo, com href, className e ref", () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <Link ref={ref} href="/pedidos" className="extra">
        Ver pedidos
      </Link>,
    );
    const link = screen.getByRole("link", { name: "Ver pedidos" });
    expect(link.getAttribute("href")).toBe("/pedidos");
    expect(link.dataset.slot).toBe("link");
    expect(link.classList).toContain("text-uui-link");
    expect(link.classList).toContain("extra");
    expect(ref.current).toBe(link);
    expect(link.hasAttribute("target")).toBe(false);
  });

  it("externo abre em nova aba com rel seguro e avisa no nome acessível", () => {
    render(
      <Link href="https://example.com" external>
        Documentação
      </Link>,
    );
    // O jsdom calcula o nome sem o espaço que o navegador põe antes do texto escondido; por isso o \s*.
    const link = screen.getByRole("link", { name: /^Documentação\s*\(abre em nova aba\)$/ });
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    expect(link.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
  });

  it("aceita externalLabel e deixa a aplicação trocar target", () => {
    render(
      <Link href="https://example.com" external externalLabel="(site externo)" target="_self">
        Documentação
      </Link>,
    );
    const link = screen.getByRole("link", { name: /^Documentação\s*\(site externo\)$/ });
    expect(link.getAttribute("target")).toBe("_self");
  });

  it("com render usa o link do roteador, mantendo estilo e eventos", async () => {
    const onClick = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
    render(
      <Link render={<RouterLink to="/pedidos" />} onClick={onClick}>
        Pedidos
      </Link>,
    );
    const link = screen.getByRole("link", { name: "Pedidos" });
    expect(link.getAttribute("href")).toBe("/app/pedidos");
    expect(link.hasAttribute("data-router")).toBe(true);
    expect(link.dataset.slot).toBe("link");
    expect(link.classList).toContain("text-uui-link");
    await userEvent.click(link);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("recebe foco pelo teclado", async () => {
    render(<Link href="/pedidos">Ver pedidos</Link>);
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "Ver pedidos" }));
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <p>
        Leia os <Link href="/termos">termos de uso</Link> e a{" "}
        <Link href="https://example.com" external>
          documentação
        </Link>
        .
      </p>,
    );
    await expectNoA11yViolations(container);
  });
});
