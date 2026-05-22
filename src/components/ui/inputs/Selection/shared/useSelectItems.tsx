import { useMemo } from "react";
import { Key, useFilter } from "react-aria-components";

import { SelectBaseProps } from "@/components/ui/inputs/Selection/shared/SelectBase";
import { ExtendedSelectItem, SelectItem } from "@/components/ui/inputs/Selection/shared/select.types";

export const SelectAllItemId = "all-item-id";
const SelectAllItem = (inputValue: string) => ({
  id: SelectAllItemId,
  label: inputValue,
  isSelectAllItem: true,
});

export const NewItemId = "new-item-id";
const NewItem = (inputValue: string) => ({
  id: NewItemId,
  label: inputValue,
  isNewItem: true,
});

export const LoadingItemId = "loading-item-id";
const LoadingItem = (inputValue: string) => ({
  id: LoadingItemId,
  label: inputValue,
  isLoadingItem: true,
});

export const ReservedItemIds = [SelectAllItemId, NewItemId, LoadingItemId];

type UseSelectItemsProps = Pick<
  SelectBaseProps,
  "showSelectAllOption" | "showNewItemOption" | "newItemMinLength" | "isLoading" | "hasLoadMore"
> & {
  initialSelectedItems?: SelectItem[] | SelectItem | null;
  selectedItems?: SelectItem[] | SelectItem | null;
  cachedItems: SelectItem[];
  inputValue: string;
  showAll: boolean;
  isMultiple: boolean;
};

export function useSelectItems({
  initialSelectedItems,
  selectedItems,
  cachedItems,
  inputValue,
  showAll,
  isMultiple,
  showSelectAllOption,
  showNewItemOption,
  newItemMinLength = 3,
  isLoading,
  hasLoadMore,
}: UseSelectItemsProps) {
  // eslint-disable-next-line @typescript-eslint/unbound-method
  const { contains } = useFilter({ sensitivity: "base" });

  const allListItems: ExtendedSelectItem[] = useMemo(() => {
    const showSelectAllItem = isMultiple && showSelectAllOption && inputValue.length === 0 && !hasLoadMore;

    const showNewItem =
      showNewItemOption &&
      inputValue.length >= newItemMinLength &&
      !cachedItems.find((item) => contains(item.label, inputValue));

    const showLoadingItem = isLoading || hasLoadMore;

    return [
      ...(showSelectAllItem ? [SelectAllItem(inputValue)] : []),
      ...cachedItems,
      ...(showNewItem ? [NewItem(inputValue)] : []),
      ...(showLoadingItem ? [LoadingItem(inputValue)] : []),
    ];
  }, [
    isMultiple,
    showNewItemOption,
    inputValue,
    newItemMinLength,
    cachedItems,
    contains,
    isLoading,
    hasLoadMore,
    showSelectAllOption,
  ]);

  const allItems = useMemo(() => {
    const items = [
      ...(Array.isArray(initialSelectedItems) ? initialSelectedItems : [initialSelectedItems]),
      ...(Array.isArray(selectedItems) ? selectedItems : [selectedItems]),
      ...allListItems,
    ].filter((item): item is SelectItem => !!item);

    const allItemsMap = new Map<Key, SelectItem>();
    items.forEach((item) => allItemsMap.set(item.id, item));
    return Array.from(allItemsMap.values());
  }, [allListItems, initialSelectedItems, selectedItems]);

  const filteredListItems = useMemo(
    () => allListItems.filter((item) => contains(item.label, inputValue)),
    [allListItems, contains, inputValue],
  );

  const listItems = useMemo(
    () => (showAll ? allListItems : filteredListItems),
    [showAll, allListItems, filteredListItems],
  );

  const selectableListItems = useMemo(
    () => listItems.filter((item) => !item.isDisabled && !ReservedItemIds.includes(String(item.id))),
    [listItems],
  );

  return { allItems, allListItems, filteredListItems, listItems, selectableListItems };
}
