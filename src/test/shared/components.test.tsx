import { render, screen } from "@testing-library/react";
import { cn } from "@/shared/lib";
import { Button, Heading, Text, TextLink } from "@/shared/ui";

describe("Button", () => {
  it("es primary, de tipo button, por defecto", () => {
    render(<Button>Enviar</Button>);
    const button = screen.getByRole("button", { name: "Enviar" });
    expect(button).toHaveAttribute("type", "button");
    expect(button).toHaveClass("bg-primary", "min-h-12");
  });

  it("aplica variante y tamaño", () => {
    render(<Button variant="danger" size="icon" aria-label="Borrar" />);
    expect(screen.getByRole("button", { name: "Borrar" })).toHaveClass("bg-danger", "h-11", "w-11");
  });

  it("anuncia la carga con un nombre accesible", () => {
    render(<Button isLoading loadingLabel="Buscando">Buscar</Button>);
    expect(screen.getByRole("button", { name: "Buscando" })).toHaveAttribute("aria-busy", "true");
  });
});

describe("Heading y TextLink", () => {
  it("separa nivel semántico y tamaño", () => {
    render(<Heading level={2} size="md">Título</Heading>);
    expect(screen.getByRole("heading", { level: 2 })).toHaveClass("text-base", "text-content");
  });

  it("abre pestaña nueva solo cuando se avisa", () => {
    render(
      <>
        <TextLink href="mailto:a@b.c">correo</TextLink>
        <TextLink href="https://b.c" newTabHint="(pestaña nueva)">web</TextLink>
      </>,
    );
    expect(screen.getByRole("link", { name: "correo" })).not.toHaveAttribute("target");
    expect(screen.getByRole("link", { name: "web (pestaña nueva)" })).toHaveAttribute("rel", "noopener noreferrer");
  });
});

describe("Text", () => {
  it.each(["sm", "base", "lg"] as const)("conserva el interlineado con size %s", (size) => {
    render(<Text size={size}>párrafo</Text>);
    expect(screen.getByText("párrafo")).toHaveClass(`text-${size}`, "leading-relaxed", "text-content");
  });
});

describe("cn con tokens propios", () => {
  it("no confunde el tamaño display con un color", () => {
    expect(cn("text-display", "text-content")).toBe("text-display text-content");
  });

  it("resuelve conflictos de radio", () => {
    expect(cn("rounded-control", "rounded-full")).toBe("rounded-full");
  });
});
