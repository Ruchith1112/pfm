import type { FormEventHandler } from "react";

type SearchFormProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
  isDisabled: boolean;
  isLoading: boolean;
};

export function SearchForm({
  value,
  onChange,
  onSubmit,
  isDisabled,
  isLoading,
}: SearchFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="flex w-full flex-col gap-3 sm:flex-row sm:items-stretch"
    >
      <label className="sr-only" htmlFor="github-username">
        GitHub username
      </label>
      <input
        id="github-username"
        name="username"
        type="search"
        autoComplete="off"
        placeholder="e.g. octocat"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={isDisabled}
        className="min-w-0 flex-1 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-base text-zinc-900 shadow-sm outline-none ring-zinc-400/30 placeholder:text-zinc-400 focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500"
      />
      <button
        type="submit"
        disabled={isDisabled || isLoading}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        {isLoading ? (
          <>
            <span
              className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-white/30 border-t-white dark:border-zinc-900/30 dark:border-t-zinc-900"
              aria-hidden
            />
            Search…
          </>
        ) : (
          "Search"
        )}
      </button>
    </form>
  );
}
