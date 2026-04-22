"use client";

import { useGithubUserSearch } from "../hooks/use-github-user-search";
import { GithubSearchView } from "./github-search-view";

/**
 * Client root: calls `useGithubUserSearch` once. Presentation lives in
 * [GithubSearchView](github-search-view.tsx).
 */
export function GithubSearchPage() {
  const {
    searchState,
    searchInput,
    setSearchInput,
    handleFormSubmit,
    handleRetry,
  } = useGithubUserSearch();

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-zinc-50/80 font-sans dark:bg-black">
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-start px-4 py-10 sm:px-6 sm:py-16">
        <GithubSearchView
          searchState={searchState}
          searchInput={searchInput}
          onSearchInputChange={setSearchInput}
          onFormSubmit={handleFormSubmit}
          onRetry={handleRetry}
        />
        <p className="mt-10 text-center text-xs text-zinc-500 dark:text-zinc-500">
          Data from the GitHub REST API. This demo does not use authentication.
        </p>
      </main>
    </div>
  );
}
