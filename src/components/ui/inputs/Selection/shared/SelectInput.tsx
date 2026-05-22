import clsx from "clsx";
import { use, useState } from "react";
import { AriaFieldProps, useFocusVisible, useFocusWithin, useHover } from "react-aria";
import {
  Button as AriaButton,
  ComboBoxStateContext as AriaComboBoxStateContext,
  Input as AriaInput,
} from "react-aria-components";
import { useTranslation } from "react-i18next";
import { ComboBoxState } from "react-stately";

import { ArrowDropDownIcon } from "@/assets/icons/general/ArrowDropDown";
import { Typography } from "@/components/ui//text/Typography/Typography";
import { SelectBaseProps } from "@/components/ui/inputs/Selection/shared/SelectBase";
import { SelectContext } from "@/components/ui/inputs/Selection/shared/select.context";
import { SelectItem } from "@/components/ui/inputs/Selection/shared/select.types";
import { InputClear } from "@/components/ui/inputs/shared/InputClear";
import { inputBase, inputSize, InputVariantProps } from "@/components/ui/inputs/shared/input.cva";
import { Tag } from "@/components/ui/text/Tag/Tag";

type SelectInputProps = InputVariantProps &
  Pick<
    SelectBaseProps,
    | "ref"
    | "placeholder"
    | "isDisabled"
    | "hideDropdownIcon"
    | "isSearchable"
    | "isClearable"
    | "onBlur"
    | "showSelectionContent"
    | "inputClassName"
  > & {
    isInvalid?: boolean;
    className?: string;
    fieldProps?: AriaFieldProps;
    onCloseComboBox?: (state: ComboBoxState<SelectItem> | null) => void;
  };

export const SelectInput = ({
  ref,
  placeholder,
  variant,
  isDisabled,
  isInvalid,
  className,
  hideDropdownIcon,
  isSearchable,
  isClearable,
  showSelectionContent,
  inputClassName,
  fieldProps,
  onCloseComboBox,
  onBlur,
}: SelectInputProps) => {
  const { t } = useTranslation();
  const state = use(AriaComboBoxStateContext);
  const { hoverProps, isHovered } = useHover({ isDisabled });
  const [isFocused, setIsFocused] = useState(false);
  const { focusWithinProps } = useFocusWithin({ onFocusWithinChange: setIsFocused });
  const { isFocusVisible } = useFocusVisible();

  const {
    fieldState,
    isOpen,
    setIsOpen,
    listItems,
    selectedItems,
    onChange,
    onClear,
    onRemove,
    isMultiple,
    isLoading,
  } = SelectContext.useSelect();

  const isEmpty = selectedItems.length === 0;

  const showTags = isMultiple && !isEmpty;

  const showClearButton =
    isClearable && isHovered && (selectedItems.length > 0 || (isSearchable && fieldState.inputValue !== ""));

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !isMultiple && !isLoading && listItems.length === 1 && !listItems[0].isDisabled) {
      e.preventDefault();
      onChange(listItems[0].id);
      onCloseComboBox?.(state);
    }

    if (
      e.key === "Backspace" &&
      isMultiple &&
      fieldState.inputValue === "" &&
      Array.isArray(fieldState.value) &&
      fieldState.value.length > 0
    ) {
      onChange(fieldState.value.slice(0, -1));
    }
  };

  return (
    <div
      ref={ref}
      className={inputBase({
        variant,
        className: clsx(
          "group flex !px-0",
          isInvalid && "border border-info-error-outline",
          isSearchable || selectedItems.length > 0 ? "!text-text-default-primary" : "!text-text-default-tertiary",
          isSearchable && "cursor-text",
          className,
        ),
      })}
      data-rac=""
      data-disabled={isDisabled}
      data-hovered={isHovered || undefined}
      data-focused={isOpen || isFocused || undefined}
      data-focus-visible={(isFocused && isFocusVisible) || undefined}
      {...hoverProps}
      {...focusWithinProps}
    >
      <div
        className={clsx(
          "relative flex flex-1 items-center truncate",
          showTags && inputSize({ variant, className: "pl-input-side-spacing pr-2" }),
        )}
      >
        {(showTags || isSearchable) && (
          <div className={clsx("flex flex-1 flex-wrap gap-2 truncate", !isSearchable && "pointer-events-none z-[1]")}>
            {showTags &&
              selectedItems.map((item) => (
                <Tag
                  key={item.id}
                  dismissable
                  isDisabled={isDisabled}
                  onDismiss={() => onRemove(item.id)}
                  excludeFromTabOrder
                  className="z-[1]"
                >
                  {item.label}
                </Tag>
              ))}

            {isSearchable && (
              <AriaInput
                placeholder={placeholder}
                onBlur={onBlur}
                className={clsx(
                  "flex-1 bg-transparent outline-none placeholder:text-text-default-tertiary disabled:text-interactive-text-disabled",
                  !showTags && inputSize({ variant, className: "rounded-input-rounding pl-input-side-spacing" }),
                  inputClassName,
                )}
                onKeyDown={onKeyDown}
              />
            )}
          </div>
        )}

        {!isSearchable && (
          <AriaButton
            isDisabled={isDisabled}
            onPress={() => setIsOpen(!isOpen)}
            onBlur={onBlur}
            className={inputSize({
              variant,
              className: clsx(
                "w-full truncate pl-input-side-spacing text-start outline-none disabled:text-interactive-text-disabled",
                showTags && "absolute inset-0 z-0",
              ),
            })}
            {...fieldProps}
          >
            {(isEmpty || !isMultiple) && (
              <Typography size="label-1" className="truncate">
                {isEmpty && placeholder}
                {!isEmpty && (showSelectionContent ? selectedItems[0].content : selectedItems[0].label)}
              </Typography>
            )}
          </AriaButton>
        )}
      </div>

      {showClearButton && <InputClear onClear={onClear} />}

      {!hideDropdownIcon && (
        <AriaButton
          excludeFromTabOrder
          aria-label={isOpen ? t("ui.closeAlt") : t("ui.openAlt")}
          className="self-stretch pl-1-5 pr-input-side-spacing outline-none"
          isDisabled={isDisabled}
          onPress={() => {
            if (!isSearchable) {
              setIsOpen(!isOpen);
            }
          }}
        >
          <ArrowDropDownIcon
            className={clsx(
              "size-6 shrink-0",
              isOpen && "rotate-180",
              isDisabled ? "text-interactive-icon-disabled" : "text-interactive-icon-idle",
            )}
            aria-hidden="true"
          />
        </AriaButton>
      )}
    </div>
  );
};
