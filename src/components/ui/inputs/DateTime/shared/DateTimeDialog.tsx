import { AriaDialogProps } from "react-aria";
import { Dialog as AriaDialog, Popover as AriaPopover } from "react-aria-components";

import { FormFieldHeader } from "@/components/ui/inputs/FormField/FormFieldHeader";
import { FormFieldHeaderClose } from "@/components/ui/inputs/FormField/FormFieldHeaderClose";
import { BottomSheet } from "@/components/ui/overlays/BottomSheet/BottomSheet";
import { useBreakpoint } from "@/hooks/useBreakpoint";

interface DateTimeDialogProps {
  children: React.ReactNode;
  footer: React.ReactNode;
  sidebar?: React.ReactNode;
  hideSidebar?: boolean;
  label: string;
  isOpen: boolean;
  triggerRef?: React.RefObject<HTMLElement | null>;
  dialogProps?: AriaDialogProps;
  onOpenChange: (open: boolean) => void;
}

export const DateTimeDialog = ({
  hideSidebar,
  children,
  footer,
  sidebar,
  label,
  isOpen,
  triggerRef,
  dialogProps,
  onOpenChange,
}: DateTimeDialogProps) => {
  const isDesktop = useBreakpoint("t");

  if (isDesktop) {
    if (!isOpen) {
      return null;
    }
    return (
      <AriaPopover triggerRef={triggerRef} isOpen={isOpen} placement="bottom start" onOpenChange={onOpenChange}>
        <AriaDialog {...dialogProps} className="!outline-none" aria-label={label}>
          <div className="flex overflow-hidden rounded-button-rounding border border-solid border-elevation-outline-1 bg-elevation-background shadow-5">
            {!hideSidebar && sidebar}
            <div className="flex flex-1 flex-col justify-between">
              {children}
              {footer}
            </div>
          </div>
        </AriaDialog>
      </AriaPopover>
    );
  }

  return (
    <BottomSheet
      label={label}
      footer={footer}
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      sheetMarginBottom={0}
      isScrollable={false}
      height="auto"
      isDismissable
    >
      {(close) => (
        <>
          <FormFieldHeader
            label={label}
            className="!mb-8 shrink-0 px-4 pt-3"
            rightContent={<FormFieldHeaderClose onClose={close} />}
          />
          {children}
          {!hideSidebar && sidebar}
        </>
      )}
    </BottomSheet>
  );
};
