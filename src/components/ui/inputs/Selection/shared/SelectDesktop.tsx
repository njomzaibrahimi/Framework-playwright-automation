import { mergeRefs } from "@react-aria/utils";
import clsx from "clsx";
import { Fragment, useMemo, useRef } from "react";
import { useLabel } from "react-aria";
import {
  ComboBox as AriaComboBox,
  ComboBoxProps as AriaComboBoxProps,
  DialogTrigger as AriaDialogTrigger,
  DialogTriggerProps as AriaDialogTriggerProps,
  Popover as AriaPopover,
  Key,
} from "react-aria-components";
import { ComboBoxState as AriaComboBoxState } from "react-stately";
import useMeasure from "react-use-measure";

import { FormField, FormFieldProps } from "@/components/ui/inputs/FormField/FormField";
import { SelectBaseProps } from "@/components/ui/inputs/Selection/shared/SelectBase";
import { SelectInput } from "@/components/ui/inputs/Selection/shared/SelectInput";
import { SelectListBox } from "@/components/ui/inputs/Selection/shared/SelectListBox";
import { SelectContext } from "@/components/ui/inputs/Selection/shared/select.context";
import { SelectItem } from "@/components/ui/inputs/Selection/shared/select.types";
import { SelectAllItemId } from "@/components/ui/inputs/Selection/shared/useSelectItems";

type SelectDesktopProps<TKey extends Key = Key> = SelectBaseProps<TKey>;

export const SelectDesktop = <TKey extends Key = Key>({
  ref,
  error,
  ignoreTriggerWidth,
  showSelectionContent,
  inputClassName,
  containerClassName,
  customTrigger,
  onBlur,
  ...props
}: SelectDesktopProps<TKey>) => {
  const {
    label,
    tooltipText,
    helperText,
    isRequired,
    rightContent,
    hideFormFieldElements,
    headerClassName,
    errorClassName,
    placeholder,
    variant,
    isDisabled,
    className,
    hideLabel,
    hideDropdownIcon,
    isSearchable,
    isClearable,
    isLoading,
  } = props;

  const formFieldProps: FormFieldProps = {
    error,
    label,
    tooltipText,
    helperText,
    isRequired,
    rightContent,
    hideFormFieldElements: hideFormFieldElements || variant === "inline",
    hideLabel,
    isDisabled,
    headerClassName,
    errorClassName,
  };

  const { labelProps, fieldProps } = useLabel({ label });

  const triggerRef = useRef<HTMLDivElement>(null);
  const closeComboBoxRef = useRef<AriaComboBoxState<SelectItem> | null>(null);
  const [wrapperRef, { width }] = useMeasure();
  const {
    fieldState,
    isOpen,
    setIsOpen,
    onInputChange,
    onChange,
    onClear,
    onSelectAll,
    listItems,
    selectableListItems,
    selectedIds,
    isMultiple,
  } = SelectContext.useSelect();

  const onSelectionChange = (value: Key | null) => {
    if (!value) {
      return;
    }

    if (value === SelectAllItemId) {
      if (selectedIds.length === selectableListItems.length) {
        onClear();
      } else {
        onSelectAll();
      }
      return;
    }

    if (!isMultiple) {
      onChange(value);
      return;
    }

    if (!Array.isArray(fieldState.value)) {
      onChange([value]);
      return;
    }

    if (fieldState.value.includes(value)) {
      onChange(fieldState.value.filter((id) => id !== value));
    } else {
      onChange(fieldState.value.concat(value));
    }
  };

  const openChangeHandler = (value: boolean) => {
    if (closeComboBoxRef.current && value) {
      closeComboBoxRef.current.setOpen(false);
      closeComboBoxRef.current = null;
    } else {
      setIsOpen(value);
    }
  };

  const WrapperComponent: React.ElementType = isSearchable ? AriaComboBox : Fragment;

  const comboBoxProps: AriaComboBoxProps<SelectItem> = {
    items: listItems,
    selectedKey: isMultiple ? null : (fieldState.value as Key),
    onSelectionChange,
    inputValue: fieldState.inputValue,
    onInputChange,
    onOpenChange: openChangeHandler,
    allowsEmptyCollection: true,
    isDisabled,
    isInvalid: !!error,
    menuTrigger: "focus",
    className: clsx("w-full", containerClassName),
  };

  const dialogTriggerProps: Omit<AriaDialogTriggerProps, "children"> = {
    isOpen,
    onOpenChange: setIsOpen,
  };

  const showPopover = useMemo(
    () => listItems.filter((item) => !item.isSelectAllItem).length > 0 || isLoading,
    [listItems, isLoading],
  );

  return (
    <WrapperComponent {...(isSearchable ? comboBoxProps : {})}>
      <FormField
        {...formFieldProps}
        {...(!isSearchable && {
          labelProps,
          className: clsx("w-full", containerClassName),
        })}
        ref={wrapperRef}
      >
        {customTrigger ? (
          <AriaDialogTrigger {...dialogTriggerProps}>
            <div {...fieldProps} ref={mergeRefs(ref, triggerRef)}>
              {customTrigger}
            </div>
          </AriaDialogTrigger>
        ) : (
          <SelectInput
            ref={mergeRefs(ref, triggerRef)}
            placeholder={placeholder}
            variant={variant}
            isDisabled={isDisabled}
            isInvalid={!!error}
            className={className}
            hideDropdownIcon={hideDropdownIcon}
            isSearchable={isSearchable}
            isClearable={isClearable}
            showSelectionContent={showSelectionContent}
            inputClassName={inputClassName}
            onBlur={onBlur}
            onCloseComboBox={(state) => {
              if (isSearchable) {
                closeComboBoxRef.current = state;
              }
            }}
            fieldProps={fieldProps}
          />
        )}

        {(!isSearchable || showPopover) && (
          <AriaPopover
            triggerRef={triggerRef}
            isOpen={isOpen}
            onOpenChange={setIsOpen}
            className="my-4 outline-none"
            style={{ width: !ignoreTriggerWidth ? width : undefined }}
            offset={0}
          >
            <SelectListBox
              {...props}
              className="max-h-80 rounded-input-rounding border border-elevation-outline-1 bg-elevation-background shadow-5 [scrollbar-width:thin]"
              autoFocus={!isSearchable}
            />
          </AriaPopover>
        )}
      </FormField>
    </WrapperComponent>
  );
};
