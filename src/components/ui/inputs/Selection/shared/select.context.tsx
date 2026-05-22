import { createContext, use, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Key } from "react-aria-components";

import { SelectBaseProps } from "@/components/ui/inputs/Selection/shared/SelectBase";
import {
  ExtendedSelectItem,
  GroupedSelectProps,
  SelectItem,
} from "@/components/ui/inputs/Selection/shared/select.types";
import { NewItemId, useSelectItems } from "@/components/ui/inputs/Selection/shared/useSelectItems";
import { useDebounceCallback } from "@/hooks/useDebounceCallback";

export namespace SelectContext {
  interface FieldState {
    value: Key | Key[] | null;
    inputValue: string;
    searchValue: string;
  }

  export type Type = {
    fieldState: FieldState;
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    isDebouncing: boolean;
    onChange: (val: Key | Key[]) => void;
    onClear: () => void;
    onSelectAll: () => void;
    onRemove: (val: Key) => void;
    listItems: ExtendedSelectItem[];
    selectableListItems: SelectItem[];
    selectedItems: SelectItem[];
    selectedIds: Key[];
    isMultiple: boolean;
  } & Pick<SelectBaseProps, "onInputChange" | "isLoading" | "hasLoadMore">;

  const Context = createContext<Type>({} as never);

  const defaultMapInitialToSelectItem = (item: { id: Key; label?: string; name?: string }) =>
    ({
      id: item.id,
      label: item.label ?? item.name ?? "",
    }) as SelectItem;

  export type ProviderProps = GroupedSelectProps &
    Pick<
      SelectBaseProps,
      | "items"
      | "onInputChange"
      | "onSearchChange"
      | "showSelectAllOption"
      | "showNewItemOption"
      | "newItemMinLength"
      | "onNewItemOption"
      | "isLoading"
      | "hasLoadMore"
      | "mapInitialToSelectItem"
    >;

  export const Provider = ({
    items,
    onInputChange,
    onSearchChange,
    showSelectAllOption,
    showNewItemOption,
    newItemMinLength,
    onNewItemOption,
    isLoading,
    hasLoadMore,
    children,
    mapInitialToSelectItem = defaultMapInitialToSelectItem,
    ...props
  }: React.PropsWithChildren<ProviderProps>) => {
    const isMultiple = props.selectionMode === "multiple";

    const initialSelectedItems = useMemo(() => {
      if (!props.initialSelection) {
        return null;
      }
      if (Array.isArray(props.initialSelection)) {
        return props.initialSelection.map(mapInitialToSelectItem);
      }
      return mapInitialToSelectItem(props.initialSelection);
    }, [props.initialSelection, mapInitialToSelectItem]);

    const [isOpen, setIsOpen] = useState(false);
    const [fieldState, setFieldState] = useState<FieldState>({
      value: props.value ?? (isMultiple ? [] : null),
      inputValue: "",
      searchValue: "",
    });
    const { callback: onSearchChangeDebounced, isDebouncing } = useDebounceCallback(onSearchChange);
    const [showAll, setShowAll] = useState(false);
    const [cachedItems, setCachedItems] = useState<SelectItem[]>(items);
    const valueRef = useRef(initialSelectedItems);

    useEffect(() => {
      if (!isLoading) {
        setCachedItems(items);
      }
    }, [isLoading, items]);

    const { allItems, allListItems, listItems, selectableListItems } = useSelectItems({
      initialSelectedItems,
      selectedItems: valueRef.current,
      cachedItems,
      inputValue: fieldState.inputValue,
      showAll,
      isMultiple,
      showSelectAllOption,
      showNewItemOption,
      newItemMinLength,
      isLoading,
      hasLoadMore,
    });

    const selectedItems = useMemo(
      () =>
        allItems.filter(({ id }) =>
          Array.isArray(fieldState.value) ? fieldState.value.includes(id) : id === fieldState.value,
        ),
      [allItems, fieldState.value],
    );

    const selectedIds = useMemo(() => selectedItems.map(({ id }) => id), [selectedItems]);

    const getItem = useCallback(
      (value: Key | null) => allItems.find((item) => item && item.id === value) ?? null,
      [allItems],
    );

    const updateValue = useCallback(
      (value: Key[] | Key | null) => {
        if (Array.isArray(value)) {
          valueRef.current = value.map((id) => getItem(id)).filter((item): item is SelectItem => item !== null);
        } else {
          valueRef.current = getItem(value);
        }
      },
      [getItem],
    );

    const getValueIds = () =>
      Array.isArray(valueRef.current) ? valueRef.current.map(({ id }) => id) : (valueRef.current?.id ?? null);

    const emitStateChanges = useCallback(
      (changes: FieldState, skipSelectionChange?: boolean) => {
        if (!skipSelectionChange && JSON.stringify(changes.value) !== JSON.stringify(getValueIds())) {
          if (isMultiple) {
            props.onChange?.(changes.value as Key[]);
          } else {
            props.onChange?.(changes.value as Key);
          }
          updateValue(changes.value);
        }
        if (changes.inputValue !== fieldState.inputValue) {
          onInputChange?.(changes.inputValue);
        }
        if (changes.searchValue !== fieldState.searchValue) {
          onSearchChangeDebounced?.(changes.searchValue);
        }
      },
      [fieldState, isMultiple, props, onInputChange, onSearchChangeDebounced, updateValue],
    );

    const syncFieldState = (value: Key | Key[] | null) => {
      const newFieldState = {
        value,
        inputValue: isMultiple || Array.isArray(value) ? fieldState.inputValue : (getItem(value)?.label ?? ""),
        searchValue: "",
      };
      setFieldState(newFieldState);
      emitStateChanges(newFieldState, true);
      if (!isMultiple) {
        setShowAll(true);
      }
    };

    useEffect(() => {
      const value = props.value ?? null;
      if (JSON.stringify(value) !== JSON.stringify(fieldState.value)) {
        syncFieldState(value);
      } else {
        updateValue(value);
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [props.value]);

    useEffect(() => {
      if (!isMultiple && fieldState.value && fieldState.inputValue === "" && getItem(fieldState.value as Key)?.label) {
        syncFieldState(fieldState.value);
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [allListItems]);

    const handleInputChange = useCallback(
      (inputValue: string) => {
        const newFieldState = {
          value: isMultiple || inputValue !== "" ? fieldState.value : null,
          inputValue,
          searchValue: inputValue,
        };
        setFieldState(newFieldState);
        emitStateChanges(newFieldState);
        setShowAll(false);
      },
      [emitStateChanges, fieldState.value, isMultiple],
    );

    const onChange = useCallback(
      (value: Key | Key[] | null) => {
        if (value === NewItemId) {
          onNewItemOption?.(fieldState.inputValue);
        } else {
          const newFieldState = {
            value,
            inputValue: isMultiple || Array.isArray(value) ? "" : (getItem(value)?.label ?? ""),
            searchValue: "",
          };
          setFieldState(newFieldState);
          emitStateChanges(newFieldState);
        }
        if (!isMultiple) {
          setIsOpen(false);
          setShowAll(true);
        }
      },
      [emitStateChanges, onNewItemOption, fieldState.inputValue, getItem, isMultiple],
    );

    const onClear = useCallback(() => {
      if (!valueRef.current || (Array.isArray(valueRef.current) && valueRef.current.length === 0)) {
        setFieldState((prev) => ({
          ...prev,
          inputValue: "",
        }));
        return;
      }

      if (isMultiple) {
        onChange([]);
      } else {
        onChange(null);
      }
    }, [isMultiple, onChange]);

    const onSelectAll = useCallback(() => {
      onChange(selectableListItems.map(({ id }) => id));
    }, [selectableListItems, onChange]);

    const onRemove = useCallback(
      (value: Key) => {
        if (isMultiple && Array.isArray(fieldState.value)) {
          onChange(fieldState.value.filter((id) => id !== value));
        }
      },
      [isMultiple, fieldState.value, onChange],
    );

    const value = useMemo(
      (): Type => ({
        fieldState,
        isOpen,
        setIsOpen,
        isDebouncing,
        onInputChange: handleInputChange,
        onChange,
        onClear,
        onSelectAll,
        onRemove,
        listItems,
        selectableListItems,
        selectedItems,
        selectedIds,
        isMultiple,
        isLoading,
        hasLoadMore,
      }),
      [
        fieldState,
        isOpen,
        setIsOpen,
        isDebouncing,
        handleInputChange,
        onChange,
        onClear,
        onSelectAll,
        onRemove,
        listItems,
        selectableListItems,
        selectedIds,
        selectedItems,
        isMultiple,
        isLoading,
        hasLoadMore,
      ],
    );

    return <Context.Provider value={value}>{children}</Context.Provider>;
  };

  export const useSelect = () => {
    const select = use(Context);
    return select;
  };
}
