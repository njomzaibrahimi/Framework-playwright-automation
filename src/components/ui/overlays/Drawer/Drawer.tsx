import { Dialog, DialogTrigger, Modal, ModalOverlay } from "react-aria-components";

export interface DrawerProps {
  isOpen?: boolean;
  portalContainerRef?: React.RefObject<HTMLElement>;
  onOpenChange?: (isOpen: boolean) => void;
  trigger?: React.ReactNode;
  children: (close: () => void) => React.ReactNode;
}

export const Drawer = ({ isOpen, portalContainerRef, onOpenChange, trigger, children }: DrawerProps) => {
  if (trigger) {
    return (
      <DialogTrigger isOpen={isOpen} onOpenChange={onOpenChange}>
        {trigger}
        <DrawerOverlay portalContainerRef={portalContainerRef}>{children}</DrawerOverlay>
      </DialogTrigger>
    );
  }

  return (
    <DrawerOverlay isOpen={isOpen} onOpenChange={onOpenChange} portalContainerRef={portalContainerRef}>
      {children}
    </DrawerOverlay>
  );
};

type DrawerOverlayProps = Omit<DrawerProps, "trigger">;

const DrawerOverlay = ({ isOpen, onOpenChange, portalContainerRef, children }: DrawerOverlayProps) => {
  return (
    <ModalOverlay
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      UNSTABLE_portalContainer={portalContainerRef?.current}
      className="bg-transparent"
    >
      <Modal className="fixed inset-y-0 right-0 z-10 w-screen bg-elevation-background entering:animate-drawer-enter-right exiting:animate-drawer-exit-right">
        <Dialog className="outline-none">{({ close }) => children(close)}</Dialog>
      </Modal>
    </ModalOverlay>
  );
};
