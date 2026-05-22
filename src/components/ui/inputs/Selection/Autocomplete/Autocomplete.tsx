import { mergeRefs } from "@react-aria/utils";
import { Key } from "react-aria-components";
import { Controller, FieldValues } from "react-hook-form";

import { SelectBase, SelectBaseProps } from "@/components/ui/inputs/Selection/shared/SelectBase";
import {
  DefaultInitialSelectItem,
  GroupedSelectControlProps,
} from "@/components/ui/inputs/Selection/shared/select.types";
import { OmitDiscriminatedUnion } from "@/types/common";

export type AutocompleteProps<
  TKey extends Key = Key,
  TInitialSelectItem = DefaultInitialSelectItem<TKey>,
> = OmitDiscriminatedUnion<SelectBaseProps<TKey, TInitialSelectItem>, "isSearchable">;

export type ControlledAutocompleteProps<
  TFieldValues extends FieldValues,
  TKey extends Key = Key,
  TInitialSelectItem = DefaultInitialSelectItem<TKey>,
> = AutocompleteProps<TKey, TInitialSelectItem> & GroupedSelectControlProps<TFieldValues, TKey>;

export const Autocomplete = <
  TFieldValues extends FieldValues,
  TKey extends Key = Key,
  TInitialSelectItem = DefaultInitialSelectItem<TKey>,
>(
  props: ControlledAutocompleteProps<TFieldValues, TKey, TInitialSelectItem>,
) => {
  if ("formControl" in props && props.formControl) {
    const { formControl, ref, ...innerProps } = props;

    return (
      <Controller
        control={formControl.control}
        name={formControl.name}
        render={({ field, fieldState: { error } }) => (
          <SelectBase
            {...innerProps}
            ref={mergeRefs(ref, field.ref)}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            isDisabled={field.disabled || props.isDisabled}
            error={props.error ?? error?.message}
            isSearchable
          />
        )}
      />
    );
  }

  return <SelectBase {...props} isSearchable />;
};
