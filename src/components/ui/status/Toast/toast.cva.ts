import { cva, VariantProps } from "class-variance-authority";

export const toastContainer = cva("m-8 w-auto p-0", {
  variants: {
    position: {
      "bottom-right": "bottom-0 right-0",
      "bottom-left": "bottom-0 left-0",
      "top-right": "right-0 top-0",
      "top-left": "left-0 top-0",
      "bottom-center": "bottom-0",
      "top-center": "top-0",
    },
  },
});

export const toastWrapper = cva(
  "min-h-0 w-auto max-w-toast overflow-hidden rounded-sm border bg-elevation-background p-0 shadow-4",
  {
    variants: {
      variant: {
        neutral: "border-elevation-outline-1",
        success: "border-info-success-outline",
        warning: "border-info-warning-outline",
        error: "border-info-error-outline",
      },
      position: {
        "bottom-right": "mt-8",
        "bottom-left": "mt-8",
        "bottom-center": "mt-8",
        "top-right": "mb-8",
        "top-left": "mb-8",
        "top-center": "mb-8",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  },
);

export type ToastVariantProps = VariantProps<typeof toastWrapper>;
