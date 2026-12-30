import { Toaster as Sonner, type ToasterProps } from "sonner";

export { toast } from "sonner";

/** Passing notices, centred above the composer. Mount once, near the root. */
export function Toaster(props: ToasterProps) {
  return (
    <Sonner
      theme="dark"
      position="bottom-center"
      offset={{ bottom: 96 }}
      duration={5000}
      visibleToasts={1}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: "flex w-full justify-center",
          title: "rounded-lg bg-surface-tertiary px-4 py-2.5 text-[13.5px] font-semibold text-text shadow-popover",
          error: "[&_[data-title]]:text-error-text [&_[data-title]]:shadow-[inset_0_0_0_1px_rgba(226,101,79,0.4),var(--shadow-popover)]",
        },
      }}
      {...props}
    />
  );
}
