import { mergeRefs } from "@react-aria/utils";
import clsx from "clsx";
import { Checkbox as AriaCheckbox, CheckboxProps as AriaCheckboxProps } from "react-aria-components";
import { Controller, FieldValues } from "react-hook-form";

import { FormFieldError, FormFieldErrorProps } from "@/components/ui/inputs/FormField/FormFieldError";
import { CheckContent } from "@/components/ui/inputs/shared/CheckContent";
import { CheckVariantProps, checkIndicatorClass } from "@/components/ui/inputs/shared/check.cva";
import { ControlProps } from "@/components/ui/inputs/shared/form.types";
import { uiGroupOutlineClass } from "@/components/ui/outline.clsx";
import { UIConfig } from "@/components/ui/uiConfig.context";

import { CheckboxCheckmark } from "./CheckboxCheckmark";

type CheckboxBaseProps = FormFieldErrorProps &
  CheckVariantProps &
  AriaCheckboxProps & {
    ref?: React.Ref<HTMLLabelElement>;
    children: string | React.ReactElement;
  };

const CheckboxBase = (props: CheckboxBaseProps) => {
  const ui = UIConfig.useConfig();

  const { className, children, isDisabled, error, variant = ui.checkbox.variant, ...rest } = props;

  const formFieldErrorProps: FormFieldErrorProps = {
    error,
    isDisabled,
  };

  return (
    <>
      <AriaCheckbox
        {...rest}
        isDisabled={isDisabled}
        isInvalid={!!error}
        aria-errormessage={error || undefined}
        className={clsx(checkIndicatorClass, className)}
      >
        <CheckboxCheckmark
          variant={variant}
          className={clsx(uiGroupOutlineClass, "group-focus-visible:outline-interactive-primary-focus")}
        />
        <CheckContent>{children}</CheckContent>
      </AriaCheckbox>
      <FormFieldError {...formFieldErrorProps} />
    </>
  );
};

export type CheckboxProps = CheckboxBaseProps;

export type ControlledCheckboxProps<TFieldValues extends FieldValues> = ControlProps<
  CheckboxProps,
  TFieldValues,
  "isSelected"
>;

export const Checkbox = <TFieldValues extends FieldValues>(props: ControlledCheckboxProps<TFieldValues>) => {
  if ("formControl" in props && props.formControl) {
    const { formControl, ref, ...innerProps } = props;

    return (
      <Controller
        control={formControl.control}
        name={formControl.name}
        render={({ field, fieldState: { error } }) => (
          <CheckboxBase
            {...innerProps}
            ref={mergeRefs(ref, field.ref)}
            isSelected={field.value}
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

  return <CheckboxBase {...props} />;
};
