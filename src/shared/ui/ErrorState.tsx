import { cn } from "../lib/cn";

interface ErrorStateProps {
  title: string;
  message: string;
  retryLabel?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({ title, message, retryLabel, onRetry, className }: ErrorStateProps) {
  return (
    <div role="alert" className={cn("glass animate-in fade-in rounded-3xl p-8 text-center duration-300", className)}>
      <span aria-hidden="true" className="mb-4 block text-4xl">⚠️</span>
      <h2 className="mb-2 text-xl font-bold text-red-800 dark:text-red-300">{title}</h2>
      <p className="mb-6 font-medium leading-relaxed text-red-800 dark:text-red-200">{message}</p>
      {onRetry && retryLabel && (
        <button
          type="button"
          onClick={onRetry}
          className="min-h-12 rounded-xl bg-red-700 px-8 py-2.5 font-bold text-white transition-colors hover:bg-red-800"
        >
          {retryLabel}
        </button>
      )}
    </div>
  );
}
