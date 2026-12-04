import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SearchForm } from "@/features/user-search";

const setup = () => {
  const onSearch = vi.fn();
  render(<SearchForm onSearch={onSearch} />);
  return {
    onSearch,
    user: userEvent.setup(),
    input: screen.getByRole("textbox", { name: "ID o nombre de usuario" }),
    button: screen.getByRole("button", { name: "Buscar" }),
  };
};

describe("SearchForm", () => {
  it("busca al pulsar Enter, sin espacios sobrantes", async () => {
    const { user, input, onSearch } = setup();
    await user.type(input, " Bret {Enter}");
    expect(onSearch).toHaveBeenCalledWith("Bret");
  });

  it("no busca al pasar el cursor", async () => {
    const { user, input, button, onSearch } = setup();
    await user.type(input, "2");
    await user.hover(button);
    expect(onSearch).not.toHaveBeenCalled();
  });

  it("señala un ID fuera de rango y bloquea el envío", async () => {
    const { user, input, button, onSearch } = setup();
    await user.type(input, "99{Enter}");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription(/solo admite IDs del 1 al 10/);
    expect(button).toBeDisabled();
    expect(onSearch).not.toHaveBeenCalled();
  });
});
