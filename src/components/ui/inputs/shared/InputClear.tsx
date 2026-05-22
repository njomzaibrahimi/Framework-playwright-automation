import clsx from "clsx";
import { useTranslation } from "react-i18next";

import { CloseIcon } from "@/assets/icons/general/Close";
import { InlineIconButton } from "@/components/ui/buttons/InlineIconButton/InlineIconButton";

interface InputClearProps {
  onClear: () => void;
  className?: string;
}

export const InputClear = ({ onClear, className }: InputClearProps) => {
  const { t } = useTranslation();

  return (
    <InlineIconButton
      className={clsx("hidden group-focus-within:block group-hover:block", className)}
      label={t("ui.clearAlt")}
      icon={CloseIcon}
      onPress={onClear}
      excludeFromTabOrder
    />
  );
};
