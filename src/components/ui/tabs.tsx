import type { ComponentProps } from "react";
import { Tabs as TabsPrimitive } from "radix-ui";
import { cn } from "../../lib/utils";

export const Tabs = TabsPrimitive.Root;

export function TabsList({ className, ...props }: ComponentProps<typeof TabsPrimitive.List>) {
  return <TabsPrimitive.List data-slot="tabs-list" className={cn("flex gap-1", className)} {...props} />;
}

/** `plain` brings no look of its own, for tab bars with their own classes. */
export function TabsTrigger({ className, variant = "default", ...props }: ComponentProps<typeof TabsPrimitive.Trigger> & { variant?: "default" | "plain" }) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        variant === "default" &&
          "pb-label-button inline-flex h-7 cursor-pointer items-center justify-center gap-1.5 rounded-sm border-0 bg-transparent px-3 text-[11.5px] text-text-tertiary transition-colors duration-(--motion-fast) hover:bg-active hover:text-text data-[state=active]:bg-text data-[state=active]:text-on-primary",
        className,
      )}
      {...props}
    />
  );
}

export function TabsContent({ className, ...props }: ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content data-slot="tabs-content" className={cn("outline-none", className)} {...props} />;
}
