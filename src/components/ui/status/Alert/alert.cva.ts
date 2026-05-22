import { cva, VariantProps } from "class-variance-authority";

export const alert = cva("min-h-0 overflow-hidden rounded-sm border bg-elevation-background p-0", {
  variants: {
    variant: {
      neutral: "border-elevation-outline-1",
      success: "border-info-success-outline",
      warning: "border-info-warning-outline",
      error: "border-info-error-outline",
    },
  },
  defaultVariants: {
    variant: "neutral",
  },
});

export type AlertVariantProps = VariantProps<typeof alert>;
