import type { CSSProperties } from "react";
import { cn } from "../../lib/utils";

export interface SkeletonProps {
  className?: string;
  style?: CSSProperties;
  /** A round placeholder (an avatar). */
  circle?: boolean;
}

/** One resting placeholder block; the pulse stops for people who ask for less motion. Size it with classes. */
export function Skeleton({ className, style, circle }: SkeletonProps) {
  return <div data-slot="skeleton" aria-hidden="true" className={cn("animate-pulse rounded-sm bg-surface-tertiary motion-reduce:animate-none", circle && "rounded-full", className)} style={style} />;
}
