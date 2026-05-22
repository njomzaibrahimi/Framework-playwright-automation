import React from "react";
import {
  Button as AriaButton,
  ButtonProps as AriaButtonProps,
  Link as AriaLink,
  LinkProps as AriaLinkProps,
} from "react-aria-components";

import { inlineIconButton } from "@/components/ui/buttons/InlineIconButton/inlineIconButton.cva";

export type InlineIconButtonProps = Omit<AriaButtonProps, "children"> & {
  label: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>> | React.ReactElement;
  link?: AriaLinkProps;
};

export const InlineIconButton = ({ label, icon: Icon, link, ...props }: InlineIconButtonProps) => {
  const Component: React.ElementType = link ? AriaLink : AriaButton;

  return (
    <Component
      {...props}
      {...link}
      isDisabled={props.isDisabled}
      className={inlineIconButton({ className: props.className })}
      aria-label={label}
    >
      {React.isValidElement(Icon) ? Icon : <Icon className="size-6" />}
    </Component>
  );
};
