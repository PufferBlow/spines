import { createCn } from "cn/config";

/**
 * Joins class names, letting a later Tailwind class win over an earlier one that sets the same thing. The radius and
 * shadows the theme adds are named here so they are recognised as such.
 */
export const cn = createCn({ extend: { theme: { radius: ["pill"], shadow: ["popover", "modal"] } } });
