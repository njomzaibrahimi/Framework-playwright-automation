import { AriaButtonProps } from "react-aria";
import { Key } from "react-aria-components";

import { FormFieldProps } from "@/components/ui/inputs/FormField/FormField";
import { SelectDesktop } from "@/components/ui/inputs/Selection/shared/SelectDesktop";
import { SelectMobile } from "@/components/ui/inputs/Selection/shared/SelectMobile";
import { SelectContext } from "@/components/ui/inputs/Selection/shared/select.context";
import {
  DefaultInitialSelectItem,
  GroupedSelectProps,
  SelectAsyncProps,
  SelectItem,
  SelectNewItemProps,
} from "@/components/ui/inputs/Selection/shared/select.types";
import { InputVariantProps } from "@/components/ui/inputs/shared/input.cva";
import { UIConfig } from "@/components/ui/uiConfig.context";
import { useBreakpoint } from "@/hooks/useBreakpoint";

export type SelectBaseProps<
  TKey extends Key = Key,
  TInitialSelectItem = DefaultInitialSelectItem<TKey>,
> = FormFieldProps &
  GroupedSelectProps<TKey, TInitialSelectItem> &
  SelectNewItemProps &
  SelectAsyncProps &
  InputVariantProps &
  Pick<AriaButtonProps, "onBlur"> & {
    ref?: React.Ref<HTMLDivElement>;
    className?: string;
    placeholder?: string;
    hideDropdownIcon?: boolean;
    isSearchable?: boolean;
    isClearable?: boolean;
    ignoreTriggerWidth?: boolean;
    items: SelectItem<TKey>[];
    inputClassName?: string;
    containerClassName?: string;
    customTrigger?: React.ReactElement;
    onInputChange?: (value: string) => void;
    onSearchChange?: (value: string) => void;
    mapInitialToSelectItem?: (item: TInitialSelectItem) => SelectItem<TKey>;
  };

export const SelectBase = <TKey extends Key = Key, TInitialSelectItem = DefaultInitialSelectItem<TKey>>(
  dProps: SelectBaseProps<TKey, TInitialSelectItem>,
) => {
  const ui = UIConfig.useConfig();

  const props = {
    ...dProps,
    selectionMode: dProps.selectionMode ?? ui.select.selectionMode,
    variant: dProps.variant ?? ui.input.variant,
    hideLabel: dProps.hideLabel ?? ui.input.hideLabel,
    isClearable: dProps.isClearable ?? ui.input.isClearable,
    isSearchable: dProps.isSearchable ?? ui.select.isSearchable,
  } as SelectBaseProps<TKey>;

  const isDesktop = useBreakpoint("t");

  return (
    <SelectContext.Provider {...(props as SelectContext.ProviderProps)}>
      {isDesktop ? <SelectDesktop {...props} /> : <SelectMobile {...props} />}
    </SelectContext.Provider>
  );
};
