type LoadingBlockProps = {
  message?: string;
};

export function LoadingBlock({ message = "Loading from GitHub…" }: LoadingBlockProps) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-4 py-12 text-zinc-600 dark:text-zinc-400"
      role="status"
      aria-live="polite"
    >
      <span
        className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-200 border-t-zinc-800 dark:border-zinc-600 dark:border-t-zinc-100"
        aria-hidden
      />
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}
