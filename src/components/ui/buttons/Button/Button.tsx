import React from "react";
import {
  Button as AriaButton,
  ButtonProps as AriaButtonProps,
  Link as AriaLink,
  LinkProps as AriaLinkProps,
} from "react-aria-components";

import { button, ButtonVariantProps } from "@/components/ui/buttons/Button/button.cva";
import { ButtonContent } from "@/components/ui/buttons/shared/ButtonContent";
import { ButtonContentVariantProps } from "@/components/ui/buttons/shared/buttonContent.cva";
import { TooltipEllipsis } from "@/components/ui/overlays/Tooltip/TooltipEllipsis";

type ButtonProps = ButtonVariantProps &
  ButtonContentVariantProps &
  AriaButtonProps & {
    children: string;
    isLoading?: boolean;
    icon?: React.FC<React.SVGProps<SVGSVGElement>>;
    link?: AriaLinkProps;
    hideText?: boolean;
    noDisableWhenLoading?: boolean;
  };

export const Button = ({
  width,
  size,
  variant,
  icon: Icon,
  iconPosition,
  children,
  isLoading,
  className,
  link,
  hideText,
  noDisableWhenLoading,
  ...props
}: ButtonProps) => {
  const Component: React.ElementType = link ? AriaLink : AriaButton;

  return (
    <TooltipEllipsis text={children}>
      {(onContentRef) => (
        <Component
          {...props}
          {...link}
          isDisabled={props.isDisabled || (isLoading && !noDisableWhenLoading)}
          className={button({ width, size, variant, className })}
        >
          <ButtonContent
            isLoading={isLoading}
            icon={Icon}
            text={children}
            ref={onContentRef}
            hideText={hideText}
            iconPosition={iconPosition}
            size={size}
          />
        </Component>
      )}
    </TooltipEllipsis>
  );
};
