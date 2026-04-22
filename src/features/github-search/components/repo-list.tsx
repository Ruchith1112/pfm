import type { GitHubRepo } from "@/lib/github";

type RepoListProps = {
  repos: GitHubRepo[];
};

type RepoListItemProps = {
  repo: GitHubRepo;
};

function RepoListItem({ repo }: RepoListItemProps) {
  return (
    <li>
      <a
        className="group block rounded-xl border border-transparent bg-zinc-50/0 px-3 py-3 transition hover:border-zinc-200 hover:bg-zinc-50 dark:hover:border-zinc-800 dark:hover:bg-zinc-900/60"
        href={repo.html_url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
          <span className="text-sm font-semibold text-zinc-900 group-hover:underline dark:text-zinc-50">
            {repo.name}
          </span>
          {repo.language ? (
            <span className="shrink-0 text-xs text-zinc-500 dark:text-zinc-400">
              {repo.language}
            </span>
          ) : null}
        </div>
        {repo.description ? (
          <p className="mt-1 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
            {repo.description}
          </p>
        ) : null}
      </a>
    </li>
  );
}

export function RepoList({ repos }: RepoListProps) {
  if (repos.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/40 px-4 py-8 text-center text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950/30 dark:text-zinc-400">
        This user has no public repositories, or the list is empty.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/40">
      <div className="border-b border-zinc-100 px-4 py-3 dark:border-zinc-800">
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
          Public repositories
          <span className="ml-2 text-zinc-500 dark:text-zinc-400">
            ({repos.length})
          </span>
        </h3>
      </div>
      <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
        {repos.map((repo) => (
          <RepoListItem key={repo.id} repo={repo} />
        ))}
      </ul>
    </div>
  );
}
