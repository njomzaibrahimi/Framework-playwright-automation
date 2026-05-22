/* eslint-disable no-restricted-globals */
import { mergeRefs } from "@react-aria/utils";
import clsx from "clsx";
import { useCallback, useEffect, useRef } from "react";
import { useNumberField } from "react-aria";
import { Input as AriaInput, NumberFieldProps as AriaNumberFieldProps, useLocale } from "react-aria-components";
import { Controller, FieldValues } from "react-hook-form";
import { NumberFieldStateOptions, useNumberFieldState } from "react-stately";

import { FormField, FormFieldProps } from "@/components/ui/inputs/FormField/FormField";
import { InputContent, InputContentProps } from "@/components/ui/inputs/Input/shared/InputContent";
import { ControlProps } from "@/components/ui/inputs/shared/form.types";
import { InputVariantProps, input } from "@/components/ui/inputs/shared/input.cva";
import { UIConfig } from "@/components/ui/uiConfig.context";

type NumberInputBaseProps = FormFieldProps &
  InputVariantProps &
  Omit<InputContentProps, "ref" | "value" | "onChange"> &
  Omit<AriaNumberFieldProps, "value" | "onChange"> & {
    ref?: React.Ref<HTMLInputElement>;
    placeholder?: string;
    inputClassName?: string;
    value?: number | null;
    onChange?: (value: number | null) => void;
  };

const NumberInputBase = (props: NumberInputBaseProps) => {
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
    name,
    value,
    onChange,
    onBlur,
    formatOptions = ui.numberInput.formatOptions,
    variant = ui.input.variant,
    hideLabel = ui.input.hideLabel,
    isClearable = ui.input.isClearable,
    ...rest
  } = props;

  const numberFieldRef = useRef<HTMLInputElement>(null);

  const { locale } = useLocale();

  const onNumberChange = useCallback(
    (numberValue: number) => onChange?.(isNaN(numberValue) ? null : numberValue),
    [onChange],
  );

  const numberProps: NumberFieldStateOptions = {
    ...rest,
    label,
    isDisabled,
    isInvalid: !!error,
    isRequired,
    onChange: onNumberChange,
    onBlur,
    locale,
    formatOptions,
  };

  const state = useNumberFieldState(numberProps);
  const { labelProps, inputProps } = useNumberField(numberProps, state, numberFieldRef);

  useEffect(() => {
    if (/[-,.]$/.test(state.inputValue) && state.validate(state.inputValue)) {
      return;
    }
    if (state.validate(state.inputValue)) {
      state.commit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.inputValue]);

  useEffect(() => {
    state.setInputValue(value?.toString() ?? "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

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
    value: state.inputValue,
    onChange: (inputValue) => {
      if (state.validate(inputValue)) {
        state.setInputValue(inputValue);
      }
    },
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

export type NumberInputProps = NumberInputBaseProps;

export type ControlledNumberInputProps<TFieldValues extends FieldValues> = ControlProps<NumberInputProps, TFieldValues>;

export const NumberInput = <TFieldValues extends FieldValues>(props: ControlledNumberInputProps<TFieldValues>) => {
  if ("formControl" in props && props.formControl) {
    const { formControl, ref, ...innerProps } = props;

    return (
      <Controller
        control={formControl.control}
        name={formControl.name}
        render={({ field, fieldState: { error } }) => (
          <NumberInputBase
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

  return <NumberInputBase {...props} />;
};
