import { FormFieldError, FormFieldErrorProps } from "@/components/ui/inputs/FormField/FormFieldError";
import { FormFieldHeader, FormFieldHeaderProps } from "@/components/ui/inputs/FormField/FormFieldHeader";

export type FormFieldProps = Omit<FormFieldHeaderProps, "isHidden" | "className" | "labelProps"> &
  Omit<FormFieldErrorProps, "isHidden" | "className"> & {
    hideLabel?: boolean;
    headerClassName?: string;
    errorClassName?: string;
    hideFormFieldElements?: boolean;
    className?: string;
  };

type FormFieldComponentProps = React.PropsWithChildren<FormFieldProps> & {
  ref?: React.Ref<HTMLDivElement>;
  labelProps?: FormFieldHeaderProps["labelProps"];
};

export const FormField = ({
  ref,
  label,
  tooltipText,
  helperText,
  isRequired,
  rightContent,
  isDisabled,
  error,
  hideLabel,
  headerClassName,
  errorClassName,
  hideFormFieldElements,
  children,
  className,
  labelProps,
}: FormFieldComponentProps) => {
  const headerProps: FormFieldHeaderProps = {
    label,
    tooltipText,
    helperText,
    isRequired,
    rightContent,
    isHidden: hideLabel || hideFormFieldElements,
    isDisabled,
    className: headerClassName,
    labelProps,
  };

  const errorProps: FormFieldErrorProps = {
    error,
    isDisabled,
    isHidden: hideFormFieldElements,
    className: errorClassName,
  };

  return (
    <div ref={ref} className={className}>
      <FormFieldHeader {...headerProps} />
      {children}
      <FormFieldError {...errorProps} />
    </div>
  );
};
