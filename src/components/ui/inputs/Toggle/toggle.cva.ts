import { VariantProps, cva } from "class-variance-authority";

import { uiGroupOutlineClass } from "@/components/ui/outline.clsx";

export const toggle = cva(
  [
    "h-6 w-10 rounded-full before:m-0-5 before:block before:aspect-square before:h-5 before:rounded-full before:transition-transform before:content-[''] group-selected:before:translate-x-4",
    uiGroupOutlineClass,
  ],
  {
    variants: {
      variant: {
        default: [
          "bg-interactive-icon-idle",
          "group-disabled:bg-interactive-icon-disabled",
          "group-hover:bg-interactive-icon-hover",
          "group-pressed:bg-interactive-icon-pressed",
          "group-selected:bg-interactive-icon-toggled",
          "group-selected:group-hover:bg-interactive-icon-hover",
          "group-selected:group-pressed:bg-interactive-icon-pressed",
          "group-focus-visible:outline-interactive-primary-focus",
          "before:bg-interactive-icon-on",
        ],
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export type ToggleVariantProps = VariantProps<typeof toggle>;
