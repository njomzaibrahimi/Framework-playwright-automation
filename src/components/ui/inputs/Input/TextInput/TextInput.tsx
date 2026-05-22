import { mergeRefs } from "@react-aria/utils";
import clsx from "clsx";
import { useRef } from "react";
import { AriaTextFieldProps, useTextField } from "react-aria";
import { Input as AriaInput, InputProps as AriaInputProps } from "react-aria-components";
import { Controller, FieldValues } from "react-hook-form";

import { FormField, FormFieldProps } from "@/components/ui/inputs/FormField/FormField";
import { InputContent, InputContentProps } from "@/components/ui/inputs/Input/shared/InputContent";
import { ControlProps } from "@/components/ui/inputs/shared/form.types";
import { input, InputVariantProps } from "@/components/ui/inputs/shared/input.cva";
import { UIConfig } from "@/components/ui/uiConfig.context";

type AllowedHTMLInputTypeAttribute = "email" | "hidden" | "tel" | "text" | "url";

type TextInputBaseProps = FormFieldProps &
  InputVariantProps &
  Omit<InputContentProps, "ref" | "value" | "onChange"> &
  Omit<AriaInputProps, "value" | "defaultValue" | "onChange" | "disabled" | "required" | "type"> &
  AriaTextFieldProps & {
    ref?: React.Ref<HTMLInputElement>;
    inputClassName?: string;
    type?: AllowedHTMLInputTypeAttribute;
  };

const TextInputBase = (props: TextInputBaseProps) => {
  const ui = UIConfig.useConfig();

  const {
    ref,
    inputClassName,
    label,
    tooltipText,
    helperText,
    isRequired,
    rightContent,
    isDisabled,
    headerClassName,
    errorClassName,
    hideFormFieldElements,
    error,
    className,
    unit,
    isLoading,
    action,
    leadingIcon,
    trailingIcon,
    value,
    name,
    onChange,
    onBlur,
    hideLabel = ui.input.hideLabel,
    variant = ui.input.variant,
    isClearable = ui.input.isClearable,
    ...rest
  } = props;

  const textFieldRef = useRef<HTMLInputElement>(null);

  const textFieldProps: AriaTextFieldProps<HTMLInputElement> = {
    ...rest,
    label,
    isDisabled,
    isInvalid: !!error,
    isRequired,
    value,
    onChange,
    onBlur,
  };

  const { labelProps, inputProps } = useTextField(textFieldProps, textFieldRef);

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

  const inputContentProps: InputContentProps = {
    unit,
    isLoading,
    isDisabled,
    action,
    leadingIcon,
    trailingIcon,
    isClearable,
    value,
    onChange,
  };

  return (
    <FormField {...formFieldProps} labelProps={labelProps} className={clsx("group w-full", className)}>
      <InputContent {...inputContentProps}>
        {(style) => (
          <AriaInput
            {...inputProps}
            ref={ref}
            className={input({
              variant,
              className: inputClassName,
            })}
            style={style}
          />
        )}
      </InputContent>
    </FormField>
  );
};

export type TextInputProps = TextInputBaseProps;

export type ControlledTextInputProps<TFieldValues extends FieldValues> = ControlProps<TextInputProps, TFieldValues>;

export const TextInput = <TFieldValues extends FieldValues>(props: ControlledTextInputProps<TFieldValues>) => {
  if ("formControl" in props && props.formControl) {
    const { formControl, ref, ...innerProps } = props;

    return (
      <Controller
        control={formControl.control}
        name={formControl.name}
        render={({ field, fieldState: { error } }) => (
          <TextInputBase
            {...innerProps}
            ref={mergeRefs(ref, field.ref)}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            isDisabled={field.disabled || props.isDisabled}
            error={props.error ?? error?.message}
          />
        )}
      />
    );
  }

  return <TextInputBase {...props} />;
};
