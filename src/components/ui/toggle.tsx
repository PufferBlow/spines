import type { ComponentProps } from "react";
import { Toggle as TogglePrimitive } from "radix-ui";

/** A button that stays pressed. It brings no look of its own; style the chosen state with `data-[state=on]:`. */
export function Toggle(props: ComponentProps<typeof TogglePrimitive.Root>) {
  return <TogglePrimitive.Root data-slot="toggle" {...props} />;
}
