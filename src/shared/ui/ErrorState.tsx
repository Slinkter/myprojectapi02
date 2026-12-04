import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import { cn } from "../lib/cn";
import { Button } from "./Button";
import { Heading, Text } from "./Typography";

interface ErrorStateProps {
  title: string;
  message: string;
  retryLabel?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({ title, message, retryLabel, onRetry, className }: ErrorStateProps) {
  return (
    <div role="alert" className={cn("glass animate-in fade-in rounded-card p-8 text-center duration-300", className)}>
      <ExclamationTriangleIcon aria-hidden="true" className="mx-auto mb-4 h-12 w-12 text-danger-content" />
      <Heading level={2} size="lg" className="mb-2 text-danger-content">{title}</Heading>
      <Text tone="danger" className="mb-6 font-medium">{message}</Text>
      {onRetry && retryLabel && (
        <Button variant="danger" onClick={onRetry} className="mx-auto">
          {retryLabel}
        </Button>
      )}
    </div>
  );
}
