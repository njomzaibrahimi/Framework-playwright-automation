import clsx from "clsx";
import { useCallback, useRef, useState } from "react";
import { DatePickerAria, useFocusVisible, useFocusWithin, useHover } from "react-aria";

import { CalendarIcon } from "@/assets/icons/general/Calendar";
import { DateTimeIcon } from "@/assets/icons/general/DateTime";
import { InlineIconButton } from "@/components/ui/buttons/InlineIconButton/InlineIconButton";
import { DateField, DateFieldHandle } from "@/components/ui/inputs/DateTime/shared/DateField";
import { InputClear } from "@/components/ui/inputs/shared/InputClear";
import { input, InputVariantProps } from "@/components/ui/inputs/shared/input.cva";

interface DatePickerInputProps extends InputVariantProps {
  ref?: React.Ref<HTMLDivElement>;
  groupProps: DatePickerAria["groupProps"];
  fieldProps: DatePickerAria["fieldProps"];
  endFieldProps?: DatePickerAria["fieldProps"];
  buttonProps: DatePickerAria["buttonProps"];
  isDisabled?: boolean;
  isInvalid?: boolean;
  disableDropdown?: boolean;
  isDateTime?: boolean;
  isClearable?: boolean;
}

export const DatePickerInput = ({
  ref,
  groupProps,
  fieldProps,
  endFieldProps,
  buttonProps,
  isDisabled,
  isInvalid,
  disableDropdown,
  variant,
  isDateTime,
  isClearable,
}: DatePickerInputProps) => {
  const [canClear, setCanClear] = useState(false);
  const { hoverProps, isHovered } = useHover({ isDisabled });
  const [isFocused, setIsFocused] = useState(false);
  const { focusWithinProps } = useFocusWithin({ onFocusWithinChange: setIsFocused });
  const { isFocusVisible } = useFocusVisible();
  const dateFieldRef = useRef<DateFieldHandle>(null);
  const endDateFieldRef = useRef<DateFieldHandle>(null);

  const onClearChange = useCallback((canClearInput: boolean) => {
    setCanClear(canClearInput);
  }, []);

  const onClear = () => {
    dateFieldRef.current?.clearField();
    fieldProps.onChange?.(null);
    const timeout = setTimeout(() => {
      endDateFieldRef.current?.clearField();
      clearTimeout(timeout);
    }, 0);
    setCanClear(false);
  };

  return (
    <div
      ref={ref}
      className={input({
        variant,
        className: clsx("group flex items-center justify-between gap-2"),
      })}
      data-rac=""
      data-hovered={isHovered || undefined}
      data-disabled={isDisabled || undefined}
      data-invalid={isInvalid || undefined}
      data-focus-within={isFocused || undefined}
      data-focus-visible={(isFocused && isFocusVisible) || undefined}
      {...groupProps}
      {...focusWithinProps}
      {...hoverProps}
    >
      <div className="flex items-center gap-2">
        <DateField
          ref={dateFieldRef}
          {...fieldProps}
          isDisabled={isDisabled}
          isInvalid={isInvalid}
          onClearChange={onClearChange}
        />
        {endFieldProps && (
          <>
            <span className="select-none">–</span>
            <DateField
              ref={endDateFieldRef}
              {...endFieldProps}
              isDisabled={isDisabled}
              isInvalid={isInvalid}
              onClearChange={onClearChange}
            />
          </>
        )}
      </div>
      <div className="flex items-center gap-2">
        {isClearable && canClear && <InputClear onClear={onClear} />}
        {!disableDropdown && (
          <InlineIconButton
            label=""
            {...buttonProps}
            icon={isDateTime ? DateTimeIcon : CalendarIcon}
            isDisabled={isDisabled}
          />
        )}
      </div>
    </div>
  );
};
