import type { FormEvent } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import { Button, Input } from "@/shared/ui";
import { cn } from "@/shared/lib";
import { useSearchInput } from "../model/useSearchInput";
import { QUERY_HINTS, SEARCH_TEXTS } from "./texts";

interface SearchFormProps {
  onSearch: (query: string) => void;
  isLoading?: boolean;
  initialValue?: string;
}

export function SearchForm({ onSearch, isLoading = false, initialValue }: SearchFormProps) {
  const { value, kind, hasError, canSubmit, handleChange } = useSearchInput(initialValue);
  const hint = QUERY_HINTS[kind];

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (canSubmit) onSearch(value.trim());
  };

  return (
    <form role="search" noValidate onSubmit={handleSubmit} className="mx-auto mb-10 w-full max-w-lg">
      <div className="flex w-full flex-col gap-3 sm:flex-row">
        <label htmlFor="user-query" className="sr-only">{SEARCH_TEXTS.inputLabel}</label>
        <Input
          id="user-query"
          value={value}
          onChange={handleChange}
          placeholder={SEARCH_TEXTS.placeholder}
          hasError={hasError}
          aria-describedby={hint ? "user-query-hint" : undefined}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="search"
        />
        <Button type="submit" disabled={!canSubmit} isLoading={isLoading} loadingLabel={SEARCH_TEXTS.loading}>
          <MagnifyingGlassIcon className="h-5 w-5" aria-hidden="true" />
          <span>{SEARCH_TEXTS.submit}</span>
        </Button>
      </div>
      <p
        id="user-query-hint"
        aria-live="polite"
        className={cn("mt-3 min-h-5 text-center text-sm font-medium", hasError ? "text-red-700 dark:text-red-300" : "text-slate-600 dark:text-slate-300")}
      >
        {hint}
      </p>
    </form>
  );
}
