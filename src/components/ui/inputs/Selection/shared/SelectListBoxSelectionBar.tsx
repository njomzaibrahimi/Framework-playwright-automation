import clsx from "clsx";
import { useTranslation } from "react-i18next";

import { TextButton } from "@/components/ui/buttons/TextButton/TextButton";
import { SelectContext } from "@/components/ui/inputs/Selection/shared/select.context";

interface SelectListBoxSelectionBarProps {
  className?: string;
}

export const SelectListBoxSelectionBar = ({ className }: SelectListBoxSelectionBarProps) => {
  const { t } = useTranslation();
  const { onClear, onSelectAll } = SelectContext.useSelect();

  return (
    <div className={clsx("flex items-center justify-between border-b border-elevation-outline-1 px-4 py-3", className)}>
      <TextButton type="button" color="primary" onPress={onSelectAll}>
        {t("ui.select.selectAll")}
      </TextButton>
      <TextButton type="button" color="secondary" onPress={onClear}>
        {t("ui.select.clearSelection")}
      </TextButton>
    </div>
  );
};
