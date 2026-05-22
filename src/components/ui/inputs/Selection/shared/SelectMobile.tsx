import clsx from "clsx";
import { useRef } from "react";
import { useLabel } from "react-aria";
import {
  DialogTrigger as AriaDialogTrigger,
  DialogTriggerProps as AriaDialogTriggerProps,
  Key,
} from "react-aria-components";

import { FormField, FormFieldProps } from "@/components/ui/inputs/FormField/FormField";
import { FormFieldHeader } from "@/components/ui/inputs/FormField/FormFieldHeader";
import { FormFieldHeaderClose } from "@/components/ui/inputs/FormField/FormFieldHeaderClose";
import { TextInput } from "@/components/ui/inputs/Input/TextInput/TextInput";
import { SelectBaseProps } from "@/components/ui/inputs/Selection/shared/SelectBase";
import { SelectInput } from "@/components/ui/inputs/Selection/shared/SelectInput";
import { SelectListBox } from "@/components/ui/inputs/Selection/shared/SelectListBox";
import { SelectListBoxSelectionBar } from "@/components/ui/inputs/Selection/shared/SelectListBoxSelectionBar";
import { SelectContext } from "@/components/ui/inputs/Selection/shared/select.context";
import { BottomSheet } from "@/components/ui/overlays/BottomSheet/BottomSheet";

type SelectMobileProps<TKey extends Key = Key> = SelectBaseProps<TKey>;

export const SelectMobile = <TKey extends Key = Key>({
  ref,
  error,
  showSelectionContent,
  inputClassName,
  containerClassName,
  customTrigger,
  onBlur,
  ...props
}: SelectMobileProps<TKey>) => {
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

  const { fieldState, isOpen, setIsOpen, onInputChange, isMultiple } = SelectContext.useSelect();

  const searchInputRef = useRef<HTMLInputElement>(null);

  const dialogTriggerProps: Omit<AriaDialogTriggerProps, "children"> = {
    isOpen,
    onOpenChange: setIsOpen,
  };

  return (
    <FormField {...formFieldProps} labelProps={labelProps} className={clsx("w-full", containerClassName)}>
      <AriaDialogTrigger {...dialogTriggerProps}>
        {customTrigger ? (
          <div {...fieldProps} ref={ref}>
            {customTrigger}
          </div>
        ) : (
          <SelectInput
            ref={ref}
            placeholder={placeholder}
            variant={variant}
            isDisabled={isDisabled}
            isInvalid={!!error}
            className={className}
            hideDropdownIcon={hideDropdownIcon}
            isSearchable={false}
            isClearable={isClearable}
            showSelectionContent={showSelectionContent}
            onBlur={onBlur}
            fieldProps={fieldProps}
          />
        )}

        <BottomSheet
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          onStateChange={(state) => {
            if (state === "opened") {
              searchInputRef.current?.focus();
            }
          }}
          label={label}
          footer={isMultiple && <SelectListBoxSelectionBar />}
          isDismissable
        >
          {(close) => (
            <div className="flex flex-col">
              {isSearchable ? (
                <TextInput
                  ref={searchInputRef}
                  label={label}
                  placeholder={placeholder}
                  value={fieldState.inputValue}
                  onChange={onInputChange}
                  rightContent={<FormFieldHeaderClose onClose={close} />}
                  inputClassName={inputClassName}
                  className="mb-1-5 px-4 pt-3"
                />
              ) : (
                <FormFieldHeader
                  label={label}
                  rightContent={<FormFieldHeaderClose onClose={close} />}
                  className="!mb-1-5 px-4 pt-3"
                />
              )}

              <SelectListBox {...props} autoFocus={!isSearchable} isScrollable={false} onClose={close} />
            </div>
          )}
        </BottomSheet>
      </AriaDialogTrigger>
    </FormField>
  );
};
