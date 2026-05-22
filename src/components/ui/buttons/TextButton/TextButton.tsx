import {
  Button as AriaButton,
  ButtonProps as AriaButtonProps,
  Link as AriaLink,
  LinkProps as AriaLinkProps,
} from "react-aria-components";

import { textButton, textButtonIcon, TextButtonVariantProps } from "@/components/ui/buttons/TextButton/textButton.cva";
import { ButtonContent } from "@/components/ui/buttons/shared/ButtonContent";
import { ButtonContentVariantProps } from "@/components/ui/buttons/shared/buttonContent.cva";
import { TooltipEllipsis } from "@/components/ui/overlays/Tooltip/TooltipEllipsis";

type TextButtonProps = TextButtonVariantProps &
  ButtonContentVariantProps &
  AriaButtonProps & {
    children: string;
    isLoading?: boolean;
    icon?: React.FC<React.SVGProps<SVGSVGElement>>;
    link?: AriaLinkProps;
    hideText?: boolean;
  };

export const TextButton = ({
  color,
  icon: Icon,
  iconPosition,
  children,
  isLoading,
  link,
  hideText,
  ...props
}: TextButtonProps) => {
  const Component: React.ElementType = link ? AriaLink : AriaButton;

  return (
    <TooltipEllipsis text={children}>
      {(onContentRef) => (
        <Component
          {...props}
          {...link}
          className={textButton({
            color,
            className: props.className,
          })}
        >
          <ButtonContent
            isLoading={isLoading}
            icon={Icon}
            text={children}
            ref={onContentRef}
            iconClassName={textButtonIcon({ color })}
            hideText={hideText}
            iconPosition={iconPosition}
          />
        </Component>
      )}
    </TooltipEllipsis>
  );
};
