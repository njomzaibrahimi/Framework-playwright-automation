import { isValidElement } from "react";
import {
  Button as AriaButton,
  ButtonProps as AriaButtonProps,
  Link as AriaLink,
  LinkProps as AriaLinkProps,
} from "react-aria-components";

import { iconButton, IconButtonVariantProps } from "@/components/ui/buttons/IconButton/iconButton.cva";

type IconButtonProps = IconButtonVariantProps &
  Omit<AriaButtonProps, "children"> & {
    label: string;
    icon: React.FC<React.SVGProps<SVGSVGElement>> | React.ReactElement;
    link?: AriaLinkProps;
  };

export const IconButton = ({ label, icon: Icon, variant, size, link, ...props }: IconButtonProps) => {
  const Component: React.ElementType = link ? AriaLink : AriaButton;

  return (
    <Component
      {...props}
      {...link}
      isDisabled={props.isDisabled}
      className={iconButton({ variant, size, className: props.className })}
      aria-label={label}
    >
      {isValidElement(Icon) ? Icon : <Icon className="size-6" />}
    </Component>
  );
};
