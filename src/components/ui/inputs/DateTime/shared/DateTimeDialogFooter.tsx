import clsx from "clsx";
import { useTranslation } from "react-i18next";

import { TextButton } from "@/components/ui/buttons/TextButton/TextButton";

interface DatePickerFooterProps {
  isValid?: boolean;
  onTodayPress?: () => void;
  onApply: () => void;
}

export const DateTimeDialogFooter = ({ isValid = true, onTodayPress, onApply }: DatePickerFooterProps) => {
  const { t } = useTranslation();

  return (
    <footer
      className={clsx(
        "flex shrink-0 items-center gap-2 bg-elevation-surface-1 px-4 py-3 t:border-t t:border-elevation-outline-1 t:bg-elevation-background t:py-1-5",
        onTodayPress ? "justify-between" : "justify-end",
      )}
    >
      {onTodayPress && (
        <TextButton type="button" color="primary" onPress={onTodayPress}>
          {t("ui.datePicker.today")}
        </TextButton>
      )}
      <TextButton type="button" color="secondary" onPress={onApply} isDisabled={!isValid}>
        {t("ui.datePicker.save")}
      </TextButton>
    </footer>
  );
};
