import { cva, VariantProps } from "class-variance-authority";

export const buttonContent = cva("flex items-center gap-icon-to-label-spacing", {
  variants: {
    iconPosition: {
      left: "flex-row pr-1-5",
      right: "flex-row-reverse pl-1-5",
    },
  },
  defaultVariants: {
    iconPosition: "left",
  },
});

export type ButtonContentVariantProps = VariantProps<typeof buttonContent>;
