import { mergeRefs } from "@react-aria/utils";
import clsx from "clsx";
import { Switch as AriaSwitch, SwitchProps as AriaSwitchProps } from "react-aria-components";
import { Controller, FieldValues } from "react-hook-form";

import { FormFieldError, FormFieldErrorProps } from "@/components/ui/inputs/FormField/FormFieldError";
import { toggle, ToggleVariantProps } from "@/components/ui/inputs/Toggle/toggle.cva";
import { CheckContent } from "@/components/ui/inputs/shared/CheckContent";
import { ControlProps } from "@/components/ui/inputs/shared/form.types";
import { UIConfig } from "@/components/ui/uiConfig.context";

type ToggleBaseProps = FormFieldErrorProps &
  ToggleVariantProps &
  AriaSwitchProps & {
    ref?: React.Ref<HTMLLabelElement>;
    children: string;
  };

const ToggleBase = (props: ToggleBaseProps) => {
  const ui = UIConfig.useConfig();

  const { className, children, isDisabled, error, variant = ui.toggle.variant, ...rest } = props;

  const formFieldErrorProps: FormFieldErrorProps = {
    error,
    isDisabled,
  };

  return (
    <>
      <AriaSwitch
        {...rest}
        isDisabled={isDisabled}
        className={clsx("group flex items-center gap-2", !isDisabled && "cursor-pointer", className)}
      >
        <div className={toggle({ variant })} />
        <CheckContent>{children}</CheckContent>
      </AriaSwitch>
      <FormFieldError {...formFieldErrorProps} />
    </>
  );
};

export type ToggleProps = ToggleBaseProps;

export type ControlledToggleProps<TFieldValues extends FieldValues> = ControlProps<
  ToggleProps,
  TFieldValues,
  "isSelected"
>;

export const Toggle = <TFieldValues extends FieldValues>(props: ControlledToggleProps<TFieldValues>) => {
  if ("formControl" in props && props.formControl) {
    const { formControl, ref, ...innerProps } = props;

    return (
      <Controller
        control={formControl.control}
        name={formControl.name}
        render={({ field, fieldState: { error } }) => (
          <ToggleBase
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

  return <ToggleBase {...props} />;
};
