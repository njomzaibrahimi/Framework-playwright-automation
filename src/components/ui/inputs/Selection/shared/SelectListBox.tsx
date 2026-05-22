import clsx from "clsx";
import { AriaListBoxProps } from "react-aria";
import { ListBox as AriaListBox, Selection } from "react-aria-components";

import { SelectBaseProps } from "@/components/ui/inputs/Selection/shared/SelectBase";
import { SelectListBoxItem } from "@/components/ui/inputs/Selection/shared/SelectListBoxItem";
import { SelectListBoxItemSelectAll } from "@/components/ui/inputs/Selection/shared/SelectListBoxItemSelectAll";
import { SelectListBoxLoadingItem } from "@/components/ui/inputs/Selection/shared/SelectListBoxLoadingItem";
import { SelectContext } from "@/components/ui/inputs/Selection/shared/select.context";
import { SelectItem } from "@/components/ui/inputs/Selection/shared/select.types";
import { SelectAllItemId } from "@/components/ui/inputs/Selection/shared/useSelectItems";

export type SelectListBoxProps = Pick<
  SelectBaseProps,
  "label" | "newItemRender" | "onLoadMore" | "selectionMode" | "isSearchable"
> & {
  className?: string;
  isScrollable?: boolean;
  onClose?: () => void;
} & Omit<
    AriaListBoxProps<SelectItem>,
    | "children"
    | "aria-label"
    | "selectionMode"
    | "items"
    | "selectedKeys"
    | "onSelectionChange"
    | "escapeKeyBehavior"
    | "shouldSelectOnPressUp"
  >;

export const SelectListBox = ({
  label,
  selectionMode,
  isSearchable,
  isScrollable = true,
  newItemRender,
  onLoadMore,
  className,
  onClose,
  ...props
}: SelectListBoxProps) => {
  const { fieldState, onChange, listItems, selectableListItems, selectedIds, isMultiple, onClear, onSelectAll } =
    SelectContext.useSelect();

  const onSelectionChange = (value: Selection) => {
    const ids = Array.from(value);
    if (!isMultiple && ids.length === 0) {
      if (fieldState.value) {
        onClose?.();
        onChange(fieldState.value);
      }
      return;
    }

    if (isMultiple && ids.includes(SelectAllItemId)) {
      if (ids.length > selectableListItems.length) {
        onClear();
      } else {
        onSelectAll();
      }
      return;
    }

    if (isMultiple) {
      onChange(ids);
    } else {
      onClose?.();
      onChange(ids[0]);
    }
  };

  return (
    <AriaListBox
      {...props}
      aria-label={label}
      selectionMode={selectionMode}
      className={clsx(
        "flex-1 outline-none",
        isScrollable ? "overflow-y-auto overflow-x-hidden" : "overflow-hidden",
        className,
      )}
      items={listItems}
      selectedKeys={selectedIds}
      onSelectionChange={onSelectionChange}
      escapeKeyBehavior="none"
      // @ts-expect-error Property 'shouldSelectOnPressUp' is missing in type 'ListBoxProps'
      shouldSelectOnPressUp
    >
      {({ isSelectAllItem, isNewItem, isLoadingItem, ...item }) => {
        if (isSelectAllItem) {
          return <SelectListBoxItemSelectAll {...item} key={item.id} />;
        }

        if (isLoadingItem) {
          return <SelectListBoxLoadingItem {...item} key={item.id} onLoadMore={onLoadMore} />;
        }

        return (
          <SelectListBoxItem
            {...item}
            key={item.id}
            isSearchable={isSearchable}
            isNewItem={isNewItem}
            newItemRender={newItemRender}
          />
        );
      }}
    </AriaListBox>
  );
};
