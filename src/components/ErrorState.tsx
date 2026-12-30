import { AlertCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyMedia, EmptyTitle } from "./ui/empty";

export interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ title = "Something went wrong", message, onRetry }: ErrorStateProps) {
  return (
    <Empty className="gap-1">
      <EmptyMedia className="mb-3 rounded-full border border-border-secondary bg-surface p-3">
        <AlertCircle className="h-6 w-6 text-error" />
      </EmptyMedia>
      <EmptyTitle className="font-sans text-base font-medium">{title}</EmptyTitle>
      <EmptyDescription className="max-w-sm text-sm text-text-secondary">{message}</EmptyDescription>
      {onRetry && (
        <EmptyContent className="mt-3">
          <Button variant="secondary" size="sm" onClick={onRetry}>
            Try again
          </Button>
        </EmptyContent>
      )}
    </Empty>
  );
}
