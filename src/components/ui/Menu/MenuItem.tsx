import clsx from "clsx";
import { MenuItem as AriaMenuItem } from "react-aria-components";

import { ArrowRightIcon } from "@/assets/icons/general/ArrowRight";
import { MenuItem as MenuItemType } from "@/components/ui/Menu/Menu";

type MenuListItemProps = MenuItemType;

export const MenuItem = ({ label, content, children, ...item }: MenuListItemProps) => {
  const hasSubmenu = !!children && children?.length > 0;

  return (
    <AriaMenuItem {...item} textValue={label} aria-label={label} className={clsx(menuItemClass, item.className)}>
      {content ?? label}
      {hasSubmenu && <ArrowRightIcon className="size-6" />}
    </AriaMenuItem>
  );
};

export const menuItemClass = clsx(
  "flex cursor-pointer items-center justify-between gap-2 px-4 py-2",
  "border-b border-b-elevation-outline-1 outline-none last:border-b-0",
  "bg-elevation-background text-interactive-text-on-bg",
  "disabled:cursor-default disabled:text-interactive-text-disabled",
  "hover:bg-interactive-primary-hover hover:text-interactive-text-on-inverted",
  "open:bg-interactive-secondary-hover open:text-interactive-text-on-inverted",
  "focus-visible:bg-interactive-primary-focus focus-visible:text-interactive-text-on-inverted",
);
