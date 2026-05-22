import clsx from "clsx";

import { Typography } from "@/components/ui/text/Typography/Typography";

export interface FormFieldErrorProps {
  error?: string;
  isDisabled?: boolean;
  isHidden?: boolean;
  className?: string;
}

export const FormFieldError = ({ error, isDisabled, isHidden, className }: FormFieldErrorProps) => {
  return (
    <Typography
      className={clsx("text-info-error", !error || isDisabled || isHidden ? "sr-only" : "mt-1-5", className)}
      size="label-3"
    >
      {error}
    </Typography>
  );
};
