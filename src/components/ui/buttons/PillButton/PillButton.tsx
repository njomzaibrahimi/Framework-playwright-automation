import {
  Button as AriaButton,
  ButtonProps as AriaButtonProps,
  ToggleButton as AriaToggleButton,
  ToggleButtonProps as AriaToggleButtonProps,
} from "react-aria-components";

import { CloseIcon } from "@/assets/icons/general/Close";
import { pillButton } from "@/components/ui/buttons/PillButton/pillButton.cva";
import { ButtonContent } from "@/components/ui/buttons/shared/ButtonContent";
import { TooltipEllipsis } from "@/components/ui/overlays/Tooltip/TooltipEllipsis";

type PillButtonProps = AriaButtonProps &
  AriaToggleButtonProps & {
    children: string;
    dismissable?: boolean;
    toggle?: boolean;
    icon?: React.FC<React.SVGProps<SVGSVGElement>>;
  };

export const PillButton = ({ children, dismissable, toggle, icon, ...props }: PillButtonProps) => {
  const Component: React.ElementType = toggle ? AriaToggleButton : AriaButton;

  return (
    <TooltipEllipsis text={children}>
      {(onContentRef) => (
        <Component
          {...props}
          className={pillButton({
            variant: toggle ? "pillToggle" : "pill",
            className: props.className,
          })}
        >
          <ButtonContent
            text={children}
            ref={onContentRef}
            icon={dismissable ? CloseIcon : icon}
            iconPosition="right"
          />
        </Component>
      )}
    </TooltipEllipsis>
  );
};
