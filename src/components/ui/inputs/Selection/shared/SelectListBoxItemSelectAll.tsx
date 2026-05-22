import { useRef } from "react";
import { ListBoxItem as AriaListBoxItem } from "react-aria-components";
import { useTranslation } from "react-i18next";

import { CheckboxCheckmark } from "@/components/ui/inputs/Checkbox/CheckboxCheckmark";
import { selectListBoxItemClass } from "@/components/ui/inputs/Selection/shared/SelectListBoxItem";
import { SelectContext } from "@/components/ui/inputs/Selection/shared/select.context";
import { SelectItem } from "@/components/ui/inputs/Selection/shared/select.types";

type SelectListBoxItemSelectAllProps = SelectItem;

export const SelectListBoxItemSelectAll = ({ id, label, isDisabled }: SelectListBoxItemSelectAllProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();
  const { selectableListItems, selectedIds } = SelectContext.useSelect();

  return (
    <AriaListBoxItem
      ref={ref}
      id={id}
      textValue={label || t("ui.select.allOption")}
      isDisabled={isDisabled}
      className={selectListBoxItemClass}
    >
      <div
        className="group"
        data-rac=""
        data-selected={selectedIds.length === selectableListItems.length || undefined}
        data-indeterminate={(selectedIds.length > 0 && selectedIds.length < selectableListItems.length) || undefined}
      >
        <CheckboxCheckmark variant="default" />
      </div>
      {t("ui.select.allOption")}
    </AriaListBoxItem>
  );
};
