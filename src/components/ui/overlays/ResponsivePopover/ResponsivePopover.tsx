import clsx from "clsx";
import React from "react";
import { Dialog, DialogTrigger, Popover } from "react-aria-components";

import { FormFieldHeader } from "@/components/ui/inputs/FormField/FormFieldHeader";
import { FormFieldHeaderClose } from "@/components/ui/inputs/FormField/FormFieldHeaderClose";
import { BottomSheet } from "@/components/ui/overlays/BottomSheet/BottomSheet";
import { useBreakpoint } from "@/hooks/useBreakpoint";

interface ResponsivePopoverProps {
  trigger: React.ReactElement;
  children: React.ReactNode;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  popoverClassName?: string;
  sheetLabel: string;
}

export const ResponsivePopover = ({
  trigger,
  isOpen,
  onOpenChange,
  children,
  popoverClassName,
  sheetLabel,
}: ResponsivePopoverProps) => {
  const isDesktop = useBreakpoint("t");

  if (!isDesktop) {
    return (
      <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} trigger={trigger} height="auto" isDismissable>
        {(close) => (
          <>
            <FormFieldHeader
              label={sheetLabel}
              rightContent={<FormFieldHeaderClose onClose={close} />}
              className="px-4 pt-3"
            />
            <div className="p-4">{children}</div>
          </>
        )}
      </BottomSheet>
    );
  }

  return (
    <DialogTrigger isOpen={isOpen} onOpenChange={onOpenChange}>
      {trigger}

      <Popover className={clsx("my-4 outline-none", popoverClassName)} offset={0} placement="bottom start">
        <Dialog className="outline-none">
          <div
            className={clsx(
              "overflow-hidden p-2 shadow-5 outline-none",
              "rounded-input-rounding border border-elevation-outline-1 bg-elevation-background",
            )}
          >
            {children}
          </div>
        </Dialog>
      </Popover>
    </DialogTrigger>
  );
};
