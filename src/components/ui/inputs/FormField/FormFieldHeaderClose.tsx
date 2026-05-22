import { Button as AriaButton } from "react-aria-components";
import { useTranslation } from "react-i18next";

import { CloseIcon } from "@/assets/icons/general/Close";

interface FormFieldHeaderCloseProps {
  onClose: () => void;
}

export const FormFieldHeaderClose = ({ onClose }: FormFieldHeaderCloseProps) => {
  const { t } = useTranslation();

  return (
    <AriaButton
      onPress={onClose}
      aria-label={t("ui.closeAlt")}
      className="shrink-0 focus-visible:outline-interactive-secondary-focus"
    >
      <CloseIcon className="size-6 text-interactive-icon-idle" />
    </AriaButton>
  );
};
