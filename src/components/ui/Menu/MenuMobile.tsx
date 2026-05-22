import clsx from "clsx";
import { useRef, useState } from "react";
import { Button as AriaButton, Menu as AriaMenu } from "react-aria-components";

import { ArrowLeftIcon } from "@/assets/icons/general/ArrowLeft";
import { MenuItem as MenuItemType, MenuProps } from "@/components/ui/Menu/Menu";
import { MenuItem, menuItemClass } from "@/components/ui/Menu/MenuItem";
import { BottomSheet } from "@/components/ui/overlays/BottomSheet/BottomSheet";

export const MenuMobile = ({ trigger, items }: MenuProps) => {
  const activeItemRef = useRef<MenuItemType | null>(null);
  const activeItemParentsRef = useRef<MenuItemType[]>([]);

  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<MenuItemType | null>(null);

  const onAction = (item: MenuItemType) => {
    if (!item.children) {
      activeItemRef.current = null;
      activeItemParentsRef.current = [];
      setActiveItem(null);
      setIsOpen(false);
      return;
    }

    if (activeItemRef.current) {
      activeItemParentsRef.current.push(activeItemRef.current);
    }
    activeItemRef.current = item;
    setActiveItem(activeItemRef.current);
  };

  const onClose = () => {
    if (activeItemRef.current) {
      return;
    }
    setIsOpen(false);
  };

  const onBack = () => {
    activeItemRef.current = activeItemParentsRef.current.pop() ?? null;
    setActiveItem(activeItemRef.current);
  };

  return (
    <BottomSheet isOpen={isOpen} onOpenChange={setIsOpen} trigger={trigger} isDismissable>
      {() => (
        <>
          {activeItem && (
            <AriaButton className={clsx(menuItemClass, "w-full !justify-start font-labels-default")} onPress={onBack}>
              <ArrowLeftIcon className="size-6" />
              {activeItem.label}
            </AriaButton>
          )}
          <AriaMenu autoFocus onClose={onClose} className="outline-none">
            {(activeItem?.children ?? items).map((item, index) => (
              // eslint-disable-next-line react/no-array-index-key
              <MenuItem key={index} {...item} onAction={() => onAction(item)} />
            ))}
          </AriaMenu>
        </>
      )}
    </BottomSheet>
  );
};
