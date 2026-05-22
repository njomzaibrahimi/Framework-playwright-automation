import { DOMAttributes } from "@react-types/shared";
import clsx from "clsx";
import { Focusable as AriaFocusable, Label as AriaLabel } from "react-aria-components";

import { InfoIcon } from "@/assets/icons/general/Info";
import { Tooltip } from "@/components/ui/overlays/Tooltip/Tooltip";
import { Typography } from "@/components/ui/text/Typography/Typography";

export interface FormFieldHeaderProps {
  label: string;
  tooltipText?: string;
  helperText?: string;
  isRequired?: boolean;
  rightContent?: React.ReactNode;
  isHidden?: boolean;
  isDisabled?: boolean;
  className?: string;
  labelProps?: DOMAttributes<HTMLLabelElement>;
}

export const FormFieldHeader = ({
  label,
  tooltipText,
  helperText,
  isRequired,
  rightContent,
  isHidden,
  isDisabled,
  className,
  labelProps,
}: FormFieldHeaderProps) => {
  return (
    <div className={clsx(isHidden ? "sr-only" : "mb-1", className)}>
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-1">
          <AriaLabel className="flex items-start gap-1" {...labelProps}>
            <Typography
              as="span"
              size="label-2"
              variant="prominent-1"
              className={clsx(isDisabled ? "text-interactive-text-disabled" : "text-text-default-primary")}
            >
              {label}
            </Typography>

            {isRequired && (
              <Typography
                as="span"
                size="label-2"
                variant="prominent-1"
                className={clsx(isDisabled ? "text-interactive-text-disabled" : "text-info-error")}
              >
                *
              </Typography>
            )}
          </AriaLabel>

          {tooltipText && (
            <Tooltip text={tooltipText}>
              <AriaFocusable>
                <InfoIcon
                  className={clsx(
                    "size-6",
                    isDisabled ? "text-interactive-icon-disabled" : "text-interactive-icon-idle",
                  )}
                  tabIndex={0}
                />
              </AriaFocusable>
            </Tooltip>
          )}
        </div>
        {rightContent}
      </div>

      {helperText && (
        <Typography
          slot="description"
          size="label-2"
          className={clsx(isDisabled ? "text-interactive-secondary-disabled" : "text-text-default-secondary")}
        >
          {helperText}
        </Typography>
      )}
    </div>
  );
};
