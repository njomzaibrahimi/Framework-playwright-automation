import { MenuTrigger as AriaMenuTrigger } from "react-aria-components";

import { MenuProps } from "@/components/ui/Menu/Menu";
import { MenuPopover } from "@/components/ui/Menu/MenuPopover";

export const MenuDesktop = ({ trigger, items }: MenuProps) => {
  return (
    <AriaMenuTrigger>
      {trigger}
      <MenuPopover items={items} />
    </AriaMenuTrigger>
  );
};
