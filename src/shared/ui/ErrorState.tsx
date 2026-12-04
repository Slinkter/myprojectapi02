import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import { cn } from "../lib/cn";
import { Button } from "./Button";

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
      <ExclamationTriangleIcon aria-hidden="true" className="mx-auto mb-4 h-12 w-12 text-red-700 dark:text-red-300" />
      <h2 className="mb-2 text-xl font-bold text-red-800 dark:text-red-300">{title}</h2>
      <p className="mb-6 font-medium leading-relaxed text-red-800 dark:text-red-200">{message}</p>
      {onRetry && retryLabel && (
        <Button onClick={onRetry} className="mx-auto bg-red-700 hover:bg-red-800 dark:bg-red-700 dark:hover:bg-red-600">
          {retryLabel}
        </Button>
      )}
    </div>
  );
}
