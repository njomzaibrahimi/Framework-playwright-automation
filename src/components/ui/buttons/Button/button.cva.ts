import { cva, VariantProps } from "class-variance-authority";

import { uiOutlineClass } from "@/components/ui/outline.clsx";

export const button = cva(["flex justify-center rounded-button-rounding", uiOutlineClass], {
  variants: {
    width: {
      s: "w-full max-w-4-5xs",
      m: "w-full max-w-3-5xs",
      l: "w-full max-w-3xs",
      fit: "w-full",
      auto: "w-auto",
    },
    size: {
      xs: "px-2",
      small: "px-2 py-height-s",
      default: "px-2 py-height-m",
      large: "px-2 py-height-l",
    },
    variant: {
      primary: [
        "bg-interactive-primary-idle",
        "text-interactive-primary-on",
        "hover:bg-interactive-primary-hover",
        "active:bg-interactive-primary-pressed",
        "focus-visible:outline-interactive-primary-focus",
        "disabled:bg-interactive-primary-disabled",
      ],
      secondary: [
        "bg-interactive-secondary-idle",
        "text-interactive-secondary-on",
        "hover:bg-interactive-secondary-hover",
        "active:bg-interactive-secondary-pressed",
        "focus-visible:outline-interactive-secondary-focus",
        "disabled:bg-interactive-secondary-disabled",
      ],
      outlined: [
        "border",
        "border-interactive-outlined-idle",
        "text-interactive-outlined-on",
        "hover:border-interactive-outlined-hover",
        "hover:text-interactive-outlined-hover",
        "active:border-interactive-outlined-pressed",
        "active:text-interactive-outlined-pressed",
        "focus-visible:outline-interactive-outlined-focus",
        "disabled:border-interactive-outlined-disabled",
        "disabled:text-interactive-outlined-disabled",

        // styles for ToggleButton - we include them here to avoid code duplication
        "selected:bg-interactive-outlined-toggled",
        "selected:text-interactive-outlined-on-toggled",
        "selected:hover:bg-interactive-outlined-hover",
        "selected:hover:text-interactive-outlined-on-toggled",
        "selected:disabled:bg-interactive-outlined-disabled",
      ],
    },
  },
  defaultVariants: {
    width: "fit",
    size: "default",
    variant: "primary",
  },
});

export type ButtonVariantProps = VariantProps<typeof button>;
