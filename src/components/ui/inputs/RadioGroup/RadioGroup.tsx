import { mergeRefs } from "@react-aria/utils";
import clsx from "clsx";
import {
  Radio as AriaRadio,
  RadioGroup as AriaRadioGroup,
  RadioGroupProps as AriaRadioGroupProps,
} from "react-aria-components";
import { Controller, FieldValues } from "react-hook-form";

import { FormField, FormFieldProps } from "@/components/ui/inputs/FormField/FormField";
import { CheckContent } from "@/components/ui/inputs/shared/CheckContent";
import { check, checkIndicatorClass, CheckVariantProps } from "@/components/ui/inputs/shared/check.cva";
import { ControlProps } from "@/components/ui/inputs/shared/form.types";
import { uiGroupOutlineClass } from "@/components/ui/outline.clsx";
import { UIConfig } from "@/components/ui/uiConfig.context";

type RadioGroupBaseProps = FormFieldProps &
  CheckVariantProps &
  AriaRadioGroupProps & {
    ref?: React.Ref<HTMLDivElement>;
    options: {
      label: string | React.ReactElement;
      value: string;
    }[];
  };

const RadioGroupBase = (props: RadioGroupBaseProps) => {
  const ui = UIConfig.useConfig();

  const {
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
    options,
    variant = ui.radioGroup.variant,
    hideLabel = ui.radioGroup.hideLabel,
    ...rest
  } = props;

  const formFieldProps: FormFieldProps = {
    className,
    error,
    label,
    tooltipText,
    helperText,
    isRequired,
    rightContent,
    hideFormFieldElements,
    hideLabel,
    isDisabled,
    headerClassName,
    errorClassName,
  };

  return (
    <AriaRadioGroup {...rest} isDisabled={isDisabled} isInvalid={!!error}>
      <FormField {...formFieldProps}>
        <div className="flex flex-col">
          {options.map((option) => (
            <AriaRadio value={option.value} className={checkIndicatorClass} key={option.value}>
              <div
                className={check({
                  variant,
                  className: clsx(
                    uiGroupOutlineClass,
                    "relative size-3-5 rounded-full p-1-5 group-focus-visible:outline-interactive-primary-focus",
                  ),
                })}
              >
                <div className="absolute hidden size-1 rounded-full bg-interactive-icon-on group-selected:block" />
              </div>

              <CheckContent>{option.label}</CheckContent>
            </AriaRadio>
          ))}
        </div>
      </FormField>
    </AriaRadioGroup>
  );
};

export type RadioGroupProps = RadioGroupBaseProps;

export type ControlledRadioGroupProps<TFieldValues extends FieldValues> = ControlProps<RadioGroupProps, TFieldValues>;

export const RadioGroup = <TFieldValues extends FieldValues>(props: ControlledRadioGroupProps<TFieldValues>) => {
  if ("formControl" in props && props.formControl) {
    const { formControl, ref, ...innerProps } = props;

    return (
      <Controller
        control={formControl.control}
        name={formControl.name}
        render={({ field, fieldState: { error } }) => (
          <RadioGroupBase
            {...innerProps}
            ref={mergeRefs(ref, field.ref)}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            name={field.name}
            isDisabled={field.disabled || props.isDisabled}
            error={props.error ?? error?.message}
          />
        )}
      />
    );
  }

  return <RadioGroupBase {...props} />;
};
