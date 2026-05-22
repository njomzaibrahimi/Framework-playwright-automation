import clsx from "clsx";
import { isValidElement, useMemo } from "react";
import useMeasure from "react-use-measure";

import { InlineIconButton, InlineIconButtonProps } from "@/components/ui/buttons/InlineIconButton/InlineIconButton";
import { InputClear } from "@/components/ui/inputs/shared/InputClear";
import { Loader } from "@/components/ui/status/Loader/Loader";
import { Typography } from "@/components/ui/text/Typography/Typography";
import { TailwindUtils } from "@/util/tailwind.utils";

export interface InputContentProps {
  unit?: string;
  isLoading?: boolean;
  isDisabled?: boolean;
  action?: {
    icon: InlineIconButtonProps["icon"];
    onClick: () => void;
    altText: string;
    className?: string;
  };
  leadingIcon?: React.FC<React.SVGProps<SVGSVGElement>> | React.ReactElement;
  trailingIcon?: React.FC<React.SVGProps<SVGSVGElement>> | React.ReactElement;
  isClearable?: boolean;
  value?: string;
  onChange?: (value: string) => void;
}

type InputContentComponentProps = InputContentProps & {
  children: (style: React.CSSProperties) => React.ReactNode;
};

export const InputContent = ({
  leadingIcon: LeadingIcon,
  trailingIcon: TrailingIcon,
  unit,
  isLoading,
  isDisabled,
  action,
  isClearable,
  value,
  onChange,
  children,
}: InputContentComponentProps) => {
  const [leadingContentRef, { width: leadingWidth }] = useMeasure();
  const [trailingContentRef, { width: trailingWidth }] = useMeasure();

  const isLeadingIconElement = LeadingIcon && isValidElement(LeadingIcon);
  const isTrailingIconElement = TrailingIcon && isValidElement(TrailingIcon);

  const sideSpacing =
    (TailwindUtils.resolvedConfig.theme?.spacing as Record<string, string>)["input-side-spacing"] || "0.75rem";
  const gap = "0.5rem";

  const showClear = isClearable && value != null && value !== "";

  const style = useMemo(() => {
    return {
      paddingLeft: `calc(${sideSpacing} + ${leadingWidth}px + ${leadingWidth > 0 ? gap : "0px"})`,
      paddingRight: `calc(${sideSpacing} + ${trailingWidth}px + ${trailingWidth > 0 ? gap : "0px"})`,
    };
  }, [leadingWidth, trailingWidth, sideSpacing, gap]);

  return (
    <div className="relative">
      {children(style)}

      {LeadingIcon && (
        <div
          ref={leadingContentRef}
          className={clsx(
            "absolute left-input-side-spacing top-1/2 -translate-y-1/2",
            !isLeadingIconElement && "pointer-events-none",
          )}
        >
          {isLeadingIconElement ? LeadingIcon : <LeadingIcon className="size-6 text-interactive-icon-idle" />}
        </div>
      )}

      <div
        ref={trailingContentRef}
        className={clsx(
          "absolute right-input-side-spacing top-1/2 flex -translate-y-1/2 items-center gap-2",
          !isTrailingIconElement && !action && !showClear && "pointer-events-none",
        )}
      >
        {showClear && <InputClear onClear={() => onChange?.("")} />}

        {unit && (
          <Typography as="span" size="label-2" variant="prominent-1" className="text-text-default-tertiary">
            {unit}
          </Typography>
        )}

        {isLoading && (
          <div className="inline-flex">
            <Loader />
          </div>
        )}

        {!isLoading && action && (
          <InlineIconButton
            icon={action.icon}
            isDisabled={isDisabled}
            onPress={action.onClick}
            excludeFromTabOrder
            label={action.altText}
            className={action.className}
          />
        )}

        {!isLoading &&
          !action &&
          TrailingIcon &&
          (isTrailingIconElement ? TrailingIcon : <TrailingIcon className="size-6 text-interactive-icon-idle" />)}
      </div>
    </div>
  );
};
