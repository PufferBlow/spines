import { useEffect, useRef, type ComponentProps } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker, type DayButton } from "react-day-picker";
import { cn } from "../../lib/utils";

const navButton = "grid size-7 cursor-pointer place-items-center rounded-sm border-0 bg-transparent p-0 text-text-secondary hover:bg-active hover:text-text aria-disabled:cursor-not-allowed aria-disabled:opacity-40";

/** A month to pick a day from, six weeks tall so it never changes height. */
export function Calendar({ className, classNames, components, ...props }: ComponentProps<typeof DayPicker>) {
  return (
    <DayPicker
      showOutsideDays
      fixedWeeks
      className={cn("relative", className)}
      classNames={{
        nav: "absolute right-0 top-0 flex gap-1",
        button_previous: navButton,
        button_next: navButton,
        month_caption: "mb-2 flex h-7 items-center",
        caption_label: "pb-label-button text-[13px] text-text",
        month_grid: "w-full border-collapse",
        weekdays: "grid grid-cols-7",
        weekday: "pb-section-label py-1 text-center text-[10.5px] text-text-muted",
        week: "mt-0.5 grid grid-cols-7",
        day: "p-0 text-center",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) => (orientation === "left" ? <ChevronLeft size={15} aria-hidden="true" /> : <ChevronRight size={15} aria-hidden="true" />),
        DayButton: CalendarDayButton,
        ...components,
      }}
      {...props}
    />
  );
}

function CalendarDayButton({ day: _day, modifiers, className, ...props }: ComponentProps<typeof DayButton>) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);
  return (
    <button
      ref={ref}
      className={cn(
        "grid h-8 w-full cursor-pointer place-items-center rounded-sm border-0 bg-transparent p-0 text-[13px] tabular-nums text-text-body transition-colors duration-(--motion-fast) hover:bg-active disabled:cursor-not-allowed disabled:opacity-30",
        modifiers.outside && "text-text-muted",
        modifiers.today && "shadow-[inset_0_0_0_1px_var(--color-border)]",
        modifiers.selected && "bg-text font-semibold text-on-primary hover:bg-text",
        className,
      )}
      {...props}
    />
  );
}
