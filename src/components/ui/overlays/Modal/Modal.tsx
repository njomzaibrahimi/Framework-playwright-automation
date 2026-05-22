import { Dialog as AriaDialog, Modal as AriaModal, ModalOverlay as AriaModalOverlay } from "react-aria-components";
import { useTranslation } from "react-i18next";

import { CloseIcon } from "@/assets/icons/general/Close";
import { InlineIconButton } from "@/components/ui/buttons/InlineIconButton/InlineIconButton";
import { modalContent, modalMain, modalOverlay, ModalVariantProps } from "@/components/ui/overlays/Modal/modal.cva";

export interface ModalProps extends ModalVariantProps {
  isOpen: boolean;
  portalContainerRef?: React.RefObject<HTMLElement>;
  onClose: () => void;
}

export const Modal = ({
  isOpen,
  portalContainerRef,
  onClose,
  aside,
  children,
}: React.PropsWithChildren<ModalProps>) => {
  const { t } = useTranslation();

  return (
    <AriaModalOverlay
      UNSTABLE_portalContainer={portalContainerRef?.current}
      className={modalOverlay({ aside })}
      isDismissable
      isOpen={isOpen}
      shouldCloseOnInteractOutside={() => {
        return !portalContainerRef?.current;
      }}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
    >
      <AriaModal className={modalMain({ aside })}>
        <AriaDialog className={modalContent({ aside })}>
          <InlineIconButton
            onPress={onClose}
            icon={CloseIcon}
            className="absolute right-0 top-0 p-2"
            label={t("ui.modal.closeBtn")}
          />
          {children}
        </AriaDialog>
      </AriaModal>
    </AriaModalOverlay>
  );
};
