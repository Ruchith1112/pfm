import type { FormEventHandler } from "react";
import type { GithubUserSearchState } from "../hooks/use-github-user-search";
import { EmptyPrompt } from "./empty-prompt";
import { LoadingBlock } from "./loading-block";
import { RepoList } from "./repo-list";
import { SearchForm } from "./search-form";
import { StatusPanel } from "./status-panel";
import { UserProfile } from "./user-profile";

const COPY = {
  empty: {
    title: "Search a GitHub profile",
    description:
      "Enter a username to load their public profile and repositories from the GitHub API. No sign-in required.",
  },
} as const;

type GithubSearchViewProps = {
  searchState: GithubUserSearchState;
  searchInput: string;
  onSearchInputChange: (value: string) => void;
  onFormSubmit: FormEventHandler<HTMLFormElement>;
  onRetry: () => void;
};

export function GithubSearchView({
  searchState,
  searchInput,
  onSearchInputChange,
  onFormSubmit,
  onRetry,
}: GithubSearchViewProps) {
  const isLoading = searchState.status === "loading";
  const isFormLocked = isLoading;

  return (
    <div className="w-full max-w-2xl space-y-6">
      <div className="space-y-2 text-center sm:text-left">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
          GitHub profile lookup
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Uses public endpoints:{" "}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
            /users/&#123;user&#125;
          </code>{" "}
          and{" "}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
            /users/&#123;user&#125;/repos
          </code>
          .
        </p>
      </div>

      <SearchForm
        value={searchInput}
        onChange={onSearchInputChange}
        onSubmit={onFormSubmit}
        isDisabled={isFormLocked}
        isLoading={isLoading}
      />

      {searchState.status === "idle" && (
        <EmptyPrompt
          title={COPY.empty.title}
          description={COPY.empty.description}
        />
      )}

      {searchState.status === "loading" && <LoadingBlock />}

      {searchState.status === "notFound" && (
        <StatusPanel
          variant="neutral"
          title="User not found"
          description={
            "No public GitHub user matches “" +
            searchState.username +
            "”. Check the spelling, or try another login."
          }
        />
      )}

      {searchState.status === "rateLimited" && (
        <StatusPanel
          variant="warning"
          title="API rate limit reached"
          description="The public GitHub API allows 60 unauthenticated requests per hour per IP. Please wait, then try again, or add a personal token in a real app."
          action={
            <button
              type="button"
              onClick={onRetry}
              className="rounded-lg bg-amber-900/10 px-3 py-2 text-sm font-semibold text-amber-950 transition hover:bg-amber-900/20 dark:bg-amber-200/10 dark:text-amber-100 dark:hover:bg-amber-200/20"
            >
              Try again
            </button>
          }
        />
      )}

      {searchState.status === "error" && (
        <StatusPanel
          variant="error"
          title={searchState.isNetwork ? "Network problem" : "Request failed"}
          description={searchState.message}
          action={
            <button
              type="button"
              onClick={onRetry}
              className="rounded-lg bg-zinc-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              Retry
            </button>
          }
        />
      )}

      {searchState.status === "success" && (
        <div className="space-y-5">
          <UserProfile user={searchState.user} />
          <RepoList repos={searchState.repos} />
        </div>
      )}
    </div>
  );
}
