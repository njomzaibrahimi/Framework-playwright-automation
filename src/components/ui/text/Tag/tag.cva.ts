import { cva, VariantProps } from "class-variance-authority";

import { uiOutlineClass } from "@/components/ui/outline.clsx";

export const tag = cva(
  [
    uiOutlineClass,
    "inline-flex items-center gap-1",
    "p-height-xs px-1-5",
    "rounded-button-rounding",
    "overflow-hidden",
    "disabled:cursor-default disabled:text-interactive-text-disabled",
  ],
  {
    variants: {
      variant: {
        blue: [
          "bg-elevation-blue-surface-1 text-interactive-primary-idle",
          "active:text-interactive-primary-pressed hover:bg-elevation-blue-surface-2",
        ],
        green: [
          "bg-elevation-green-surface-1 text-info-success",
          "active:text-elevation-green-surface-3 hover:bg-elevation-green-surface-2",
        ],
        purple: [
          "bg-elevation-purple-surface-1 text-elevation-purple-surface-2",
          "active:text-elevation-purple-surface-3 hover:bg-elevation-purple-surface-4",
        ],
        red: [
          "bg-elevation-red-surface-1 text-info-error",
          "active:text-elevation-red-surface-4 hover:bg-elevation-red-surface-2",
        ],
      },
    },
    defaultVariants: {
      variant: "blue",
    },
  },
);

export type TagVariantProps = VariantProps<typeof tag>;
