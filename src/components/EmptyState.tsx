import type { ReactNode } from "react";
import { fishUrl } from "../identity";
import { Empty, EmptyContent, EmptyDescription, EmptyMedia, EmptyTitle } from "./ui/empty";

export interface EmptyStateProps {
  /** Replaces the sleepy fish. */
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

/** A sleepy fish, one line of help and, if there is one, a single action. */
export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <Empty>
      {icon ? <EmptyMedia>{icon}</EmptyMedia> : <img src={fishUrl("sleepy", "ink")} alt="" width={64} height={64} className="size-16 select-none" draggable={false} />}
      <EmptyTitle>{title}</EmptyTitle>
      {description && <EmptyDescription>{description}</EmptyDescription>}
      {action && <EmptyContent>{action}</EmptyContent>}
    </Empty>
  );
}
