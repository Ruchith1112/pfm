"use client";

import { fetchGithubUserData } from "@/lib/github";
import type { GitHubRepo, GitHubUser, GitHubUserDataResult } from "@/lib/github";
import { useCallback, useState } from "react";

/**
 * One discriminated-union source of truth for the GitHub user search view.
 * Avoids desynced loading/error/boolean flags.
 */
export type GithubUserSearchState =
  | { status: "idle" }
  | { status: "loading"; username: string }
  | {
      status: "success";
      username: string;
      user: GitHubUser;
      repos: GitHubRepo[];
    }
  | { status: "notFound"; username: string }
  | { status: "rateLimited"; username: string }
  | {
      status: "error";
      username: string;
      message: string;
      isNetwork: boolean;
    };

function errorMessageForApiFailure(
  result: GitHubUserDataResult
): string {
  if (result.ok) return "";
  if (result.error.type !== "http" || result.error.status <= 0) {
    return "We couldn’t load this profile. Please try again.";
  }
  return `GitHub returned an error (HTTP ${result.error.status}). Try again in a moment.`;
}

export function useGithubUserSearch() {
  const [searchState, setSearchState] = useState<GithubUserSearchState>({
    status: "idle",
  });
  const [searchInput, setSearchInput] = useState("");

  const runSearch = useCallback(async (rawUsername: string) => {
    const username = rawUsername.trim();
    if (!username) {
      return;
    }

    setSearchState({ status: "loading", username });

    const result = await fetchGithubUserData(username);

    if (result.ok) {
      setSearchState({
        status: "success",
        username,
        user: result.user,
        repos: result.repos,
      });
      return;
    }

    if (result.error.type === "notFound") {
      setSearchState({ status: "notFound", username });
      return;
    }
    if (result.error.type === "rateLimited") {
      setSearchState({ status: "rateLimited", username });
      return;
    }
    if (result.error.type === "http" && result.error.status === 0) {
      setSearchState({
        status: "error",
        username,
        message:
          "Couldn’t reach GitHub. Check your network connection, then try again.",
        isNetwork: true,
      });
      return;
    }
    setSearchState({
      status: "error",
      username,
      message: errorMessageForApiFailure(result),
      isNetwork: false,
    });
  }, []);

  const handleFormSubmit = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      void runSearch(searchInput);
    },
    [runSearch, searchInput]
  );

  const handleRetry = useCallback(() => {
    if (searchState.status === "error") {
      void runSearch(searchState.username);
      return;
    }
    if (searchState.status === "rateLimited") {
      void runSearch(searchState.username);
    }
  }, [runSearch, searchState]);

  return {
    searchState,
    searchInput,
    setSearchInput,
    runSearch,
    handleFormSubmit,
    handleRetry,
  };
}
