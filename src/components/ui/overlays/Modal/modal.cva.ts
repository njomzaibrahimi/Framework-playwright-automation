import { cva, VariantProps } from "class-variance-authority";

export type ModalVariantProps = VariantProps<typeof modalContent>;

export const modalContent = cva(
  [
    "relative flex w-full flex-col items-center gap-4 p-8 pt-10 t:p-10 t:pb-8",
    "border-elevation-outline-1 bg-elevation-background outline-none",
  ],
  {
    variants: {
      aside: {
        left: "h-screen rounded-none border-r",
        right: "h-screen rounded-none border-l",
        center: "rounded-ml border",
      },
    },
    defaultVariants: {
      aside: "center",
    },
  },
);

export const modalOverlay = cva(
  [
    "fixed inset-0 z-10 flex h-[--visual-viewport-height] w-screen items-start overflow-y-auto bg-elevation-surface-2/80",
  ],
  {
    variants: {
      aside: {
        left: "justify-start p-0",
        right: "justify-end p-0",
        center: "justify-center p-4",
      },
    },
    defaultVariants: {
      aside: "center",
    },
  },
);

export const modalMain = cva(["my-auto w-full max-w-modal"], {
  variants: {
    aside: {
      left: "entering:animate-drawer-enter-left exiting:animate-drawer-exit-left",
      right: "entering:animate-drawer-enter-right exiting:animate-drawer-exit-right",
      center: "",
    },
  },
  defaultVariants: {
    aside: "center",
  },
});
