import { render } from "@testing-library/react";
import { expectNoA11yViolations } from "../test/a11y";
import { Skeleton } from "./skeleton";

describe("Skeleton", () => {
  it("é decorativo e usa a forma de linha por padrão", () => {
    const { container } = render(<Skeleton />);
    const skeleton = container.firstElementChild as HTMLElement;
    expect(skeleton.getAttribute("aria-hidden")).toBe("true");
    expect(skeleton.dataset.shape).toBe("line");
  });

  it("aplica forma, largura e altura", () => {
    const { container } = render(<Skeleton shape="block" width="50%" height={120} />);
    const skeleton = container.firstElementChild as HTMLElement;
    expect(skeleton.dataset.shape).toBe("block");
    expect(skeleton.style.width).toBe("50%");
    expect(skeleton.style.height).toBe("120px");
  });

  it("repassa className e style sem perder as dimensões", () => {
    const { container } = render(<Skeleton shape="circle" width={48} className="extra" style={{ margin: 4 }} />);
    const skeleton = container.firstElementChild as HTMLElement;
    expect(skeleton.dataset.slot).toBe("skeleton");
    expect(skeleton.classList).toContain("extra");
    expect(skeleton.style.width).toBe("48px");
    expect(skeleton.style.margin).toBe("4px");
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <div aria-busy="true">
        <Skeleton shape="circle" />
        <Skeleton />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
