import { cva, VariantProps } from "class-variance-authority";

export const loaderWrapper = cva("flex items-center justify-center", {
  variants: {
    size: {
      default: "size-6",
      l: "size-16",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export const loader = cva("animate-loader-spin", {
  variants: {
    size: {
      default: "size-3-5",
      l: "size-8",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export type LoaderVariantProps = VariantProps<typeof loader>;
