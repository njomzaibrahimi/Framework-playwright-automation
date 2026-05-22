import { createCalendar } from "@internationalized/date";
import { DateFieldStateOptions } from "@react-stately/datepicker";
import { useEffect, useImperativeHandle, useRef } from "react";
import { useDateField, useLocale } from "react-aria";
import { useDateFieldState } from "react-stately";

import { DateSegmentItem } from "@/components/ui/inputs/DateTime/shared/DateSegmentItem";

export interface DateFieldHandle {
  clearField: () => void;
}

type DateFieldProps = Omit<DateFieldStateOptions, "locale" | "createCalendar"> & {
  ref?: React.Ref<DateFieldHandle>;
  onClearChange?: (canClear: boolean) => void;
};

export const DateField = ({ ref, onClearChange, ...props }: DateFieldProps) => {
  const { locale } = useLocale();
  const state = useDateFieldState({
    ...props,
    locale,
    createCalendar,
  });

  const dataFieldRef = useRef<HTMLDivElement>(null);
  const { fieldProps } = useDateField(props, state, dataFieldRef);

  useImperativeHandle(ref, () => ({
    clearField: () => {
      state.setValue(null);
    },
  }));

  useEffect(() => {
    onClearChange?.(state.segments.some((segment) => segment.type !== "literal" && segment.isPlaceholder === false));
  }, [state.segments, onClearChange]);

  return (
    <div {...fieldProps} ref={dataFieldRef} className="relative">
      <div className="flex">
        {state.segments.map((segment, i) => (
          <DateSegmentItem
            // eslint-disable-next-line react/no-array-index-key
            key={i}
            segment={segment}
            state={state}
            isDisabled={props.isDisabled}
          />
        ))}
      </div>
    </div>
  );
};
