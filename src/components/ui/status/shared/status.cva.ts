import { cva } from "class-variance-authority";

export const statusIcon = cva("size-6 shrink-0", {
  variants: {
    variant: {
      neutral: "text-interactive-icon-idle",
      success: "text-info-success",
      warning: "text-info-warning",
      error: "text-info-error",
    },
  },
  defaultVariants: {
    variant: "neutral",
  },
});

export const statusSeparator = cva("h-px shrink-0 self-stretch t:h-auto t:w-px", {
  variants: {
    variant: {
      neutral: "bg-elevation-outline-1",
      success: "bg-info-success-outline",
      warning: "bg-info-warning-outline",
      error: "bg-info-error-outline",
    },
  },
  defaultVariants: {
    variant: "neutral",
  },
});
