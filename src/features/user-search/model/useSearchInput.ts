import { useState, type ChangeEvent } from "react";
import { validateQuery } from "./validateQuery";

export function useSearchInput(initialValue = "") {
  const [value, setValue] = useState(initialValue);
  const kind = validateQuery(value);

  return {
    value,
    kind,
    hasError: kind === "outOfRange",
    canSubmit: kind === "id" || kind === "username",
    handleChange: (event: ChangeEvent<HTMLInputElement>) => setValue(event.target.value),
  };
}
