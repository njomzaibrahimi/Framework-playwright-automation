import { useCallback } from "react";
import { ListBoxItem as AriaListBoxItem } from "react-aria-components";
import { useTranslation } from "react-i18next";

import { selectListBoxItemClass } from "@/components/ui/inputs/Selection/shared/SelectListBoxItem";
import { SelectContext } from "@/components/ui/inputs/Selection/shared/select.context";
import { SelectItem } from "@/components/ui/inputs/Selection/shared/select.types";
import { Loader } from "@/components/ui/status/Loader/Loader";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

type SelectListBoxLoadingItemProps = Omit<SelectItem, "isDisabled"> & {
  onLoadMore?: () => void;
};

export const SelectListBoxLoadingItem = ({ id, label, onLoadMore }: SelectListBoxLoadingItemProps) => {
  const { t } = useTranslation();
  const { isDebouncing, isLoading, hasLoadMore } = SelectContext.useSelect();

  const onIntersection = useCallback(() => {
    if (!isDebouncing && !isLoading && hasLoadMore) {
      onLoadMore?.();
    }
  }, [isDebouncing, isLoading, hasLoadMore, onLoadMore]);

  const { setRef } = useIntersectionObserver({
    onIntersection,
    rootMargin: "40px",
  });

  return (
    <AriaListBoxItem
      id={id}
      textValue={label || t("shared.loadingState.text")}
      isDisabled
      className={selectListBoxItemClass}
    >
      <div
        ref={(ref) => {
          setRef(ref);

          return () => {
            setRef(null);
          };
        }}
        className="flex flex-1 justify-center text-interactive-primary-idle"
      >
        <Loader />
      </div>
    </AriaListBoxItem>
  );
};
