import { cva, VariantProps } from "class-variance-authority";

import { uiOutlineClass } from "@/components/ui/outline.clsx";

export const pillButton = cva(
  [
    uiOutlineClass,
    "justify-center",
    "items-center",
    "gap-1",
    "px-2",
    "p-height-xs",
    "rounded-button-rounding",

    "text-text-default-tertiary",
    "disabled:text-interactive-tertiary-on-disabled",
    "bg-interactive-tertiary-idle",
    "hover:bg-interactive-tertiary-hover",
    "focus-visible:outline-interactive-tertiary-focus",
  ],
  {
    variants: {
      variant: {
        pill: ["pressed:bg-interactive-tertiary-pressed"],
        pillToggle: [
          "selected:bg-interactive-tertiary-toggled",
          "selected:text-interactive-tertiary-on-toggled",
          "selected:hover:text-interactive-tertiary-hover",
        ],
      },
    },
  },
);

export type PillButtonVariants = VariantProps<typeof pillButton>;
