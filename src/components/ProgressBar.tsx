import { Progress } from "./ui/progress";

/**
 * A transfer's progress. With a known total it fills as bytes arrive; without one (a server that did
 * not say how big the file is) it is an indeterminate bar.
 */
export function ProgressBar({ loaded, total, label, className = "" }: { loaded: number; total: number; label: string; className?: string }) {
  const percent = total > 0 ? Math.min(100, Math.round((loaded / total) * 100)) : null;
  return <Progress value={percent} aria-label={label} className={className} />;
}
