import { Popover as AriaPopover, Menu as AriaMenu, SubmenuTrigger as AriaSubmenuTrigger } from "react-aria-components";

import { MenuProps } from "@/components/ui/Menu/Menu";
import { MenuItem } from "@/components/ui/Menu/MenuItem";

type MenuPopoverProps = Pick<MenuProps, "items">;

export const MenuPopover = ({ items }: MenuPopoverProps) => {
  return (
    <AriaPopover className="outline-none">
      <div className="overflow-hidden rounded-input-rounding border border-elevation-outline-1 shadow-5 outline-none">
        <AriaMenu>
          {items.map((item, index) =>
            !item.children || item.children.length === 0 ? (
              // eslint-disable-next-line react/no-array-index-key
              <MenuItem key={index} {...item} />
            ) : (
              // eslint-disable-next-line react/no-array-index-key
              <AriaSubmenuTrigger key={index}>
                <MenuItem {...item} />
                <MenuPopover items={item.children} />
              </AriaSubmenuTrigger>
            ),
          )}
        </AriaMenu>
      </div>
    </AriaPopover>
  );
};
