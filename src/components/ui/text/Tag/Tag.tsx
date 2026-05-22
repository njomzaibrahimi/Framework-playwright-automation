import clsx from "clsx";
import { Button as AriaButton, ButtonProps as AriaButtonProps } from "react-aria-components";
import { useTranslation } from "react-i18next";

import { CloseIcon } from "@/assets/icons/general/Close";
import { TooltipEllipsis } from "@/components/ui/overlays/Tooltip/TooltipEllipsis";
import { tag, TagVariantProps } from "@/components/ui/text/Tag/tag.cva";
import { Typography } from "@/components/ui/text/Typography/Typography";

type TagProps = TagVariantProps &
  AriaButtonProps & {
    className?: string;
    children: string;
    dismissable?: boolean;
    isDisabled?: boolean;
    onDismiss?: () => void;
  };

export const Tag = ({ variant, className, children, dismissable, isDisabled, onDismiss, ...props }: TagProps) => {
  const { t } = useTranslation();

  const buttonProps = { isDisabled, onPress: onDismiss, label: t("ui.tag.dismiss"), ...props };

  return (
    <TooltipEllipsis text={children}>
      {(onContentRef) => (
        <div
          className={tag({
            variant,
            className: clsx("pointer-events-none", className),
          })}
        >
          <Typography ref={onContentRef} variant="default" size="label-2" as="span" className="truncate">
            {children}
          </Typography>

          {dismissable && (
            <AriaButton {...buttonProps} className="pointer-events-auto shrink-0">
              <CloseIcon className="size-4" />
            </AriaButton>
          )}
        </div>
      )}
    </TooltipEllipsis>
  );
};
