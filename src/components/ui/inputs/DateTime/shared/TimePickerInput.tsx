import clsx from "clsx";
import { useState } from "react";
import { DateFieldAria, useFocusVisible, useFocusWithin, useHover } from "react-aria";
import { TimeFieldState } from "react-stately";

import { ClockIcon } from "@/assets/icons/general/Clock";
import { InlineIconButton } from "@/components/ui/buttons/InlineIconButton/InlineIconButton";
import { TimeField } from "@/components/ui/inputs/DateTime/shared/TimeField";
import { InputClear } from "@/components/ui/inputs/shared/InputClear";
import { input, InputVariantProps } from "@/components/ui/inputs/shared/input.cva";

interface DatePickerInputProps extends InputVariantProps {
  ref?: React.Ref<HTMLDivElement>;
  fieldProps: DateFieldAria["fieldProps"];
  state: TimeFieldState;
  isDisabled?: boolean;
  isInvalid?: boolean;
  disableDropdown?: boolean;
  isClearable?: boolean;
  onPress: () => void;
}

export const TimePickerInput = ({
  ref,
  fieldProps,
  state,
  isDisabled,
  isInvalid,
  disableDropdown,
  variant,
  isClearable,
  onPress,
}: DatePickerInputProps) => {
  const { hoverProps, isHovered } = useHover({ isDisabled });
  const [isFocused, setIsFocused] = useState(false);
  const { focusWithinProps } = useFocusWithin({ onFocusWithinChange: setIsFocused });
  const { isFocusVisible } = useFocusVisible();

  const canClear = state.segments.some((segment) => segment.type !== "literal" && segment.isPlaceholder === false);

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
      {...focusWithinProps}
      {...hoverProps}
    >
      <TimeField fieldProps={fieldProps} state={state} isDisabled={isDisabled} />
      <div className="flex items-center gap-2">
        {isClearable && canClear && <InputClear onClear={() => state.setValue(null)} />}
        {!disableDropdown && <InlineIconButton label="" onPress={onPress} icon={ClockIcon} isDisabled={isDisabled} />}
      </div>
    </div>
  );
};
