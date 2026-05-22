import { cva } from "class-variance-authority";

import { uiOutlineClass } from "@/components/ui/outline.clsx";

export const inlineIconButton = cva([
  "inline-flex rounded-button-rounding text-interactive-icon-idle",
  "active:text-interactive-icon-pressed",
  "hover:text-interactive-icon-hover",
  "focus-visible:outline-interactive-icon-focus",
  "disabled:text-interactive-icon-disabled",
  uiOutlineClass,
]);
