import { VariantProps, cva } from "class-variance-authority";

export const check = cva("flex items-center justify-center border-2", {
  variants: {
    variant: {
      default: [
        "border-interactive-icon-idle",
        "group-disabled:border-interactive-icon-disabled",
        "group-hover:border-interactive-icon-hover",
        "group-pressed:border-interactive-icon-pressed",
        "group-selected:border-interactive-icon-toggled",
        "group-selected:bg-interactive-icon-toggled",
        "group-selected:group-hover:bg-interactive-icon-hover",
        "group-selected:group-hover:border-interactive-icon-hover",
        "group-selected:group-pressed:bg-interactive-icon-pressed",
        "group-selected:group-pressed:border-interactive-icon-pressed",
        "group-indeterminate:border-interactive-icon-toggled",
        "group-indeterminate:bg-interactive-icon-toggled",
        "group-indeterminate:group-hover:bg-interactive-icon-hover",
        "group-indeterminate:group-hover:border-interactive-icon-hover",
        "group-indeterminate:group-pressed:bg-interactive-icon-pressed",
        "group-indeterminate:group-pressed:border-interactive-icon-pressed",
        "group-invalid:border-info-error-outline",
      ],
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export type CheckVariantProps = VariantProps<typeof check>;

export const checkIndicatorClass = "group flex items-center gap-2";
