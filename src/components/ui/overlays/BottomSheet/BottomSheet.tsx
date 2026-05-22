import { useResizeObserver, useViewportSize } from "@react-aria/utils";
import clsx from "clsx";
import { animate, AnimatePresence, motion, useMotionValue } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Dialog, DialogTrigger, Modal, ModalOverlay } from "react-aria-components";

import { DomUtils } from "@/util/dom.utils";

const MotionModal = motion.create(Modal);
const MotionModalOverlay = motion.create(ModalOverlay);

const inertiaTransition = {
  type: "inertia" as const,
  bounceStiffness: 300,
  bounceDamping: 40,
  timeConstant: 300,
};

const staticTransition = {
  duration: 0.5,
  ease: [0.32, 0.72, 0, 1],
};

type BottomSheetState = "closed" | "opening" | "opened" | "closing";

interface BottomSheetBaseProps {
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  onStateChange?: (state: BottomSheetState) => void;
  isDismissable?: boolean;
  isScrollable?: boolean;
  height?: "auto" | "full";
  label?: string;
  portalContainerRef?: React.RefObject<HTMLElement>;
  children: React.ReactNode | ((close: () => void) => React.ReactNode);
  footer?: React.ReactNode;
  sheetMarginTop?: number;
  sheetMarginBottom?: number;
}

const BottomSheetBase = ({
  isOpen,
  onOpenChange,
  onStateChange,
  isDismissable = false,
  isScrollable = true,
  height = "full",
  label,
  portalContainerRef,
  children,
  footer,
  sheetMarginTop = 96,
  sheetMarginBottom = 128,
}: BottomSheetBaseProps) => {
  const viewport = useViewportSize();

  const { sheetHeight, windowHeight } = useMemo(() => {
    const sh = viewport.height - sheetMarginTop;
    const wh = Math.max(window.innerHeight, viewport.height) - sheetMarginTop;
    return { sheetHeight: sh, windowHeight: wh };
  }, [viewport.height, sheetMarginTop]);

  const y = useMotionValue(sheetHeight);

  const closeVelocityRef = useRef<boolean>(true);
  const overlayRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const focusTrapRef = useRef<HTMLDivElement>(null);

  const [footerHeight, setFooterHeight] = useState<number>(0);

  useResizeObserver({
    ref: footerRef,
    onResize: () => {
      setFooterHeight(footerRef.current?.offsetHeight || 0);
    },
  });

  const oldHeightRef = useRef<number>(0);

  useResizeObserver({
    ref: dialogRef,
    onResize: () => {
      const rect = dialogRef.current?.getBoundingClientRect();
      if (!rect || oldHeightRef.current === rect.height) {
        return;
      }
      oldHeightRef.current = rect.height;
      if (rect.bottom < viewport.height) {
        y.stop();
        animate(y, -(rect.height - viewport.height + sheetMarginTop));
      }
    },
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <MotionModalOverlay
          isOpen
          UNSTABLE_portalContainer={portalContainerRef?.current}
          className="fixed left-0 top-0 z-10 w-screen"
          onOpenChange={onOpenChange}
          isDismissable={isDismissable}
          style={{ height: viewport.height }}
          ref={overlayRef}
        >
          <motion.div
            className="pointer-events-none absolute inset-0 bg-elevation-surface-2/80"
            animate={{ opacity: 1 }}
            initial={{ opacity: 0 }}
            exit={{ opacity: 0 }}
          />
          <MotionModal
            isDismissable
            className={clsx(
              "pointer-events-none flex w-full flex-col items-stretch justify-end outline-none will-change-transform",
              isScrollable ? "h-auto" : "h-full",
            )}
            animate={{ y: 0, opacity: 1 }}
            initial={{ y: windowHeight, opacity: 1 }}
            exit={{ y: windowHeight, opacity: 1 }}
            onAnimationComplete={(data: { y: number }) => {
              onStateChange?.(data.y === 0 ? "opened" : "closed");
            }}
            onAnimationStart={(data: { y: number }) => {
              onStateChange?.(data.y === 0 ? "opening" : "closing");
            }}
            transition={staticTransition}
            style={{ y, minHeight: "100%" }}
            drag="y"
            dragElastic={1}
            dragConstraints={overlayRef}
            onDragStart={() => {
              if (document.activeElement && DomUtils.isKeyboardInput(document.activeElement)) {
                focusTrapRef.current?.focus();
              }
              y.animation?.stop();
              closeVelocityRef.current = isScrollable ? y.get() >= -10 : true;
              containerRef.current?.style.setProperty("pointer-events", "none");
            }}
            onDragEnd={(e, { velocity }) => {
              containerRef.current?.style.removeProperty("pointer-events");
              if (y.get() > 0) {
                if ((closeVelocityRef.current && velocity.y > 10) || y.get() > 200) {
                  onOpenChange?.(false);
                } else {
                  animate(y, 0, { ...inertiaTransition, min: 0, max: 0 });
                }
              }
            }}
          >
            <Dialog
              className="relative flex min-h-0 flex-1 flex-col items-stretch outline-none"
              ref={dialogRef}
              aria-label={label}
            >
              {({ close }) => (
                <>
                  <div
                    style={{ minHeight: `${sheetMarginTop}px` }}
                    className={clsx("shrink-0", height === "auto" && "grow")}
                  />
                  <div
                    className={clsx(
                      "pointer-events-auto relative flex min-h-0 flex-col items-stretch rounded-t-xl bg-elevation-background",
                      height === "full" && "flex-1",
                    )}
                  >
                    <div
                      className={clsx(
                        "absolute bottom-full left-0 w-full outline-none",
                        isDismissable ? "h-0" : "h-screen",
                      )}
                      ref={focusTrapRef}
                      tabIndex={-1}
                    />
                    <div
                      className={clsx("flex min-h-0 grow flex-col items-stretch", isScrollable ? "shrink-0" : "shrink")}
                      ref={containerRef}
                    >
                      {typeof children === "function" ? children(close) : children}
                    </div>
                    <div className="shrink-0" style={{ height: `${footerHeight + sheetMarginBottom}px` }} />
                    <div className="absolute top-full h-screen w-full bg-elevation-background" />
                  </div>
                </>
              )}
            </Dialog>
          </MotionModal>
          {footer && (
            <motion.div
              className="absolute bottom-0 w-full bg-elevation-surface-1"
              ref={footerRef}
              animate={{ y: 0 }}
              initial={{ y: windowHeight }}
              exit={{ y: windowHeight }}
              transition={staticTransition}
            >
              {footer}
            </motion.div>
          )}
        </MotionModalOverlay>
      )}
    </AnimatePresence>
  );
};

export type BottomSheetProps = BottomSheetBaseProps & {
  trigger?: React.ReactNode;
};

export const BottomSheet = ({
  isOpen,
  portalContainerRef,
  onOpenChange,
  trigger,
  children,
  ...rest
}: BottomSheetProps) => {
  const [isSheetOpen, setIsSheetOpen] = useState<boolean>(!!isOpen);

  const hasTrigger = !!trigger;

  useEffect(() => {
    if (hasTrigger) {
      setIsSheetOpen(!!isOpen);
    }
  }, [isOpen, hasTrigger]);

  if (trigger) {
    const handleOpenChange = (open: boolean) => {
      setIsSheetOpen(open);
      onOpenChange?.(open);
    };

    return (
      <DialogTrigger isOpen={isSheetOpen} onOpenChange={handleOpenChange}>
        {trigger}
        <BottomSheetBase
          isOpen={isSheetOpen}
          onOpenChange={handleOpenChange}
          portalContainerRef={portalContainerRef}
          {...rest}
        >
          {children}
        </BottomSheetBase>
      </DialogTrigger>
    );
  }

  return (
    <BottomSheetBase isOpen={isOpen} onOpenChange={onOpenChange} portalContainerRef={portalContainerRef} {...rest}>
      {children}
    </BottomSheetBase>
  );
};
