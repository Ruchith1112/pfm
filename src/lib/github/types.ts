/**
 * Shapes for fields we read from the GitHub REST API.
 * @see https://docs.github.com/en/rest
 */
export type GitHubUser = {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  followers: number;
  html_url: string;
};

export type GitHubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  updated_at: string;
};

export type GitHubUserDataResult =
  | {
      ok: true;
      user: GitHubUser;
      repos: GitHubRepo[];
    }
  | {
      ok: false;
      error:
        | { type: "notFound" }
        | { type: "rateLimited" }
        | { type: "http"; status: number; bodySnippet?: string };
    };
