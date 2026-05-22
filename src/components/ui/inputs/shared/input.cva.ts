import { cva, cx, VariantProps } from "class-variance-authority";
import { ClassProp } from "class-variance-authority/types";

import { uiOutlineClass } from "@/components/ui/outline.clsx";

export const inputBase = cva(
  [
    "w-full rounded-input-rounding bg-elevation-background px-input-side-spacing",
    "font-primary font-labels-default text-text-default-primary placeholder:text-text-default-tertiary",
    uiOutlineClass,
    "invalid:border invalid:border-info-error-outline",
    "focus:border focus:border-interactive-primary-idle",
    "focus-within:border focus-within:border-interactive-primary-idle",
    "focus-visible:outline-interactive-primary-focus",
    "hover:border hover:border-interactive-primary-hover",
    "disabled:text-interactive-text-disabled",
  ],
  {
    variants: {
      variant: {
        outlined: ["border border-elevation-outline-2 disabled:hover:border-elevation-outline-2"],
        filled: [
          "border border-elevation-surface-2 disabled:hover:border-elevation-surface-2",
          "bg-elevation-surface-2 focus:bg-elevation-background",
        ],
        inline: ["border border-transparent bg-transparent disabled:hover:border-transparent"],
      },
    },
    defaultVariants: {
      variant: "outlined",
    },
  },
);
type InputBaseProps = VariantProps<typeof inputBase>;

export const inputSize = cva("", {
  variants: {
    variant: {
      outlined: "py-height-s text-label-1",
      filled: "py-height-s text-label-1",
      inline: "py-height-xs text-label-2",
    },
  },
  defaultVariants: {
    variant: "outlined",
  },
});
type InputSizeProps = VariantProps<typeof inputSize>;

export interface InputVariantProps extends InputBaseProps, InputSizeProps {}
export const input = (props: InputVariantProps & ClassProp) => {
  const { className, ...rest } = props;
  return cx(inputBase(rest), inputSize(rest), className);
};
