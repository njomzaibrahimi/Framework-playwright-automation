import clsx from "clsx";
import { useMemo, useRef } from "react";
import { ListBoxItem as AriaListBoxItem } from "react-aria-components";
import { useTranslation } from "react-i18next";

import { CheckboxCheckmark } from "@/components/ui/inputs/Checkbox/CheckboxCheckmark";
import { SelectBaseProps } from "@/components/ui/inputs/Selection/shared/SelectBase";
import { SelectContext } from "@/components/ui/inputs/Selection/shared/select.context";
import { SelectItem } from "@/components/ui/inputs/Selection/shared/select.types";

type SelectListBoxItemProps = Pick<SelectBaseProps, "isSearchable" | "newItemRender"> &
  SelectItem & {
    isNewItem?: boolean;
  };

export const SelectListBoxItem = ({
  isSearchable,
  isNewItem,
  newItemRender,
  id,
  label,
  content,
  isDisabled,
}: SelectListBoxItemProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();
  const { selectedIds, isMultiple } = SelectContext.useSelect();

  const itemContent = useMemo(() => {
    if (isNewItem) {
      return newItemRender?.(label) ?? `${t("ui.autocomplete.createNewBtn")} '${label}'`;
    }
    return content ?? label;
  }, [isNewItem, newItemRender, label, content, t]);

  return (
    <AriaListBoxItem
      ref={ref}
      id={id}
      textValue={label}
      isDisabled={isDisabled}
      className={clsx(
        selectListBoxItemClass,
        !isMultiple && "selected:bg-interactive-primary-idle selected:text-interactive-text-on-inverted",
        isNewItem ? "text-interactive-primary-idle" : "text-interactive-text-on-bg",
      )}
    >
      {isMultiple && !isSearchable && <CheckboxCheckmark variant="default" />}
      {isMultiple && isSearchable && (
        <div className="group" data-rac="" data-selected={selectedIds.includes(id) || undefined}>
          <CheckboxCheckmark variant="default" />
        </div>
      )}
      {itemContent}
    </AriaListBoxItem>
  );
};

export const selectListBoxItemClass = clsx(
  "group flex cursor-pointer items-center gap-2 px-4 py-2",
  "border-b border-b-elevation-outline-1 outline-none last:border-b-0",
  "text-label-2 font-labels-default text-interactive-text-on-bg",
  "hover:text-interactive-text-hover",
  "focus-visible:bg-interactive-primary-focus focus-visible:text-interactive-text-on-inverted",
  "disabled:cursor-default disabled:text-interactive-text-disabled",
);
