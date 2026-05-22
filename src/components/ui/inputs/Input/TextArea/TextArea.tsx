import { mergeRefs } from "@react-aria/utils";
import clsx from "clsx";
import { useRef } from "react";
import { AriaTextFieldProps, useTextField } from "react-aria";
import { TextArea as AriaTextArea, TextAreaProps as AriaTextAreaProps } from "react-aria-components";
import { Controller, FieldValues } from "react-hook-form";

import { FormField, FormFieldProps } from "@/components/ui/inputs/FormField/FormField";
import { InputClear } from "@/components/ui/inputs/shared/InputClear";
import { ControlProps } from "@/components/ui/inputs/shared/form.types";
import { InputVariantProps, input } from "@/components/ui/inputs/shared/input.cva";
import { UIConfig } from "@/components/ui/uiConfig.context";

type TextAreaBaseProps = FormFieldProps &
  InputVariantProps &
  Omit<AriaTextAreaProps, "value" | "defaultValue" | "onChange" | "disabled" | "required"> &
  AriaTextFieldProps & {
    ref?: React.Ref<HTMLTextAreaElement>;
    isClearable?: boolean;
    inputClassName?: string;
  };

const TextAreaBase = (props: TextAreaBaseProps) => {
  const ui = UIConfig.useConfig();

  const {
    ref,
    className,
    inputClassName,
    error,
    label,
    tooltipText,
    helperText,
    isRequired,
    rightContent,
    isDisabled,
    headerClassName,
    errorClassName,
    hideFormFieldElements,
    value,
    name,
    onChange,
    onBlur,
    hideLabel = ui.input.hideLabel,
    variant = ui.input.variant,
    isClearable = ui.input.isClearable,
    ...rest
  } = props;

  const textFieldRef = useRef<HTMLTextAreaElement>(null);

  const textFieldProps: AriaTextFieldProps<HTMLTextAreaElement> = {
    ...rest,
    label,
    isDisabled,
    isInvalid: !!error,
    isRequired,
    value,
    onChange,
    onBlur,
  };

  const { labelProps, inputProps } = useTextField<"textarea">(textFieldProps, textFieldRef);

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

  const showClear = isClearable && value != null && value !== "";

  return (
    <FormField {...formFieldProps} labelProps={labelProps} className={clsx("w-full", className)}>
      <div className="group relative h-full">
        <AriaTextArea
          {...inputProps}
          className={input({ variant, className: clsx("block h-full min-h-8", inputClassName) })}
          ref={ref}
        />
        {showClear && (
          <InputClear
            onClear={() => onChange?.("")}
            className="absolute right-input-side-spacing top-input-side-spacing"
          />
        )}
      </div>
    </FormField>
  );
};

export type TextAreaProps = TextAreaBaseProps;

export type ControlledTextAreaProps<TFieldValues extends FieldValues> = ControlProps<TextAreaProps, TFieldValues>;

export const TextArea = <TFieldValues extends FieldValues>(props: ControlledTextAreaProps<TFieldValues>) => {
  if ("formControl" in props && props.formControl) {
    const { formControl, ref, ...innerProps } = props;

    return (
      <Controller
        control={formControl.control}
        name={formControl.name}
        render={({ field, fieldState: { error } }) => (
          <TextAreaBase
            {...innerProps}
            ref={mergeRefs(ref, field.ref)}
            value={field.value ?? ""}
            onChange={field.onChange}
            isDisabled={field.disabled || props.isDisabled}
            error={props.error ?? error?.message}
          />
        )}
      />
    );
  }

  return <TextAreaBase {...props} />;
};
