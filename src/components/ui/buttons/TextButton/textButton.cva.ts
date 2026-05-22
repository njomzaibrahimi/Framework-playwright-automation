import { cva, VariantProps } from "class-variance-authority";

import { uiOutlineClass } from "@/components/ui/outline.clsx";

export const textButton = cva(
  [
    uiOutlineClass,
    "rounded-button-rounding",
    "flex",
    "justify-center",
    "items-center",
    "gap-1",
    "p-height-xs",
    "group",
    "focus-visible:outline-interactive-primary-focus",
    "disabled:text-interactive-text-disabled",
    "hover:text-interactive-text-hover",
    "active:text-interactive-text-pressed",
  ],
  {
    variants: {
      color: {
        dual: ["text-interactive-text-on-bg"],
        secondary: ["text-interactive-text-on-bg"],
        primary: ["text-interactive-text-on-bg-2"],
      },
    },
    defaultVariants: {
      color: "primary",
    },
  },
);

export const textButtonIcon = cva(
  [
    "size-6 shrink-0",
    "group-hover:text-interactive-text-hover",
    "group-active:text-interactive-text-pressed",
    "group-disabled:text-interactive-text-disabled",
  ],
  {
    variants: {
      color: {
        dual: ["text-interactive-text-on-bg-2"],
        secondary: ["text-interactive-text-on-bg"],
        primary: ["text-interactive-text-on-bg-2"],
      },
    },
  },
);

export type TextButtonVariantProps = VariantProps<typeof textButton>;
