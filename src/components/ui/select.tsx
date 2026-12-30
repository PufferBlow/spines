import type { ComponentProps } from "react";
import { Select as SelectPrimitive } from "radix-ui";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "../../lib/utils";

export const SelectRoot = SelectPrimitive.Root;
export const SelectValue = SelectPrimitive.Value;

export function SelectTrigger({ className, children, ...props }: ComponentProps<typeof SelectPrimitive.Trigger>) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        "group inline-flex h-9 min-w-0 cursor-pointer items-center justify-between gap-2.5 rounded-md border-0 bg-surface-secondary px-3 text-left text-[13px] text-text outline-none hover:bg-hover focus-visible:shadow-[0_0_0_2px_var(--color-background-secondary),0_0_0_4px_var(--color-text)] disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      <SelectPrimitive.Icon asChild>
        <ChevronDown size={14} aria-hidden="true" className="shrink-0 text-text-tertiary transition-transform duration-(--motion-fast) group-data-[state=open]:rotate-180" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

export function SelectContent({ className, children, ...props }: ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        position="popper"
        sideOffset={6}
        collisionPadding={8}
        className={cn("z-[80] max-h-72 min-w-(--radix-select-trigger-width) overflow-hidden rounded-lg bg-surface-tertiary text-text shadow-popover", className)}
        {...props}
      >
        <SelectPrimitive.Viewport className="flex flex-col gap-px p-1.5">{children}</SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

export function SelectItem({ className, children, ...props }: ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "flex cursor-pointer select-none items-center justify-between gap-3 whitespace-nowrap rounded-sm px-2.5 py-2 text-[13px] text-text-body outline-none data-[highlighted]:bg-active data-[highlighted]:text-text data-[state=checked]:font-semibold",
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator>
        <Check size={13} aria-hidden="true" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}
