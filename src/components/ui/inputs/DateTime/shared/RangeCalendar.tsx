import { CalendarDate } from "@internationalized/date";
import { useRangeCalendar } from "@react-aria/calendar";
import { RangeCalendarState, RangeCalendarStateOptions } from "@react-stately/calendar";
import clsx from "clsx";
import { useMemo, useRef } from "react";
import { DateValue } from "react-aria";

import { CalendarGrid } from "@/components/ui/inputs/DateTime/shared/CalendarGrid";
import { CalendarSelectHeader } from "@/components/ui/inputs/DateTime/shared/CalendarSelectHeader";

interface DateRange {
  start: DateValue;
  end: DateValue;
}

interface CalendarProps {
  className?: string;
  leftCalendarState: RangeCalendarState;
  rightCalendarState: RangeCalendarState;
  calendarProps: Omit<RangeCalendarStateOptions, "locale" | "createCalendar">;
  onApply: () => void;
  onRangeChange?: (value: DateRange | null) => void;
  onDateSelection?: (date: DateValue, calendarSide?: "left" | "right") => void;
  onDateHover?: (date: DateValue | null) => void;
  rangeSelection?: {
    start: DateValue | null;
    end: DateValue | null;
    isSelecting: boolean;
  };
  hoverDate?: DateValue | null;
  onKeyboardNavigation?: (event: React.KeyboardEvent, date: DateValue, calendarSide: "left" | "right") => boolean;
}

export const RangeCalendar = ({
  className,
  leftCalendarState,
  rightCalendarState,
  calendarProps,
  onApply,
  onRangeChange: _onRangeChange,
  onDateSelection,
  onDateHover,
  rangeSelection,
  hoverDate,
  onKeyboardNavigation,
}: CalendarProps) => {
  const leftRef = useRef<HTMLDivElement | null>(null);
  const rightRef = useRef<HTMLDivElement | null>(null);

  const { calendarProps: leftCalendarAriaProps } = useRangeCalendar(calendarProps, leftCalendarState, leftRef);
  const { calendarProps: rightCalendarAriaProps } = useRangeCalendar(calendarProps, rightCalendarState, rightRef);

  const leftDate = leftCalendarState.visibleRange.start;
  const rightDate = rightCalendarState.visibleRange.start;

  const handleLeftKeyboardNavigation = (event: React.KeyboardEvent, date: DateValue) => {
    return onKeyboardNavigation?.(event, date, "left") ?? false;
  };

  const handleRightKeyboardNavigation = (event: React.KeyboardEvent, date: DateValue) => {
    return onKeyboardNavigation?.(event, date, "right") ?? false;
  };

  const handleLeftNavigate = (newDate: CalendarDate) => {
    const rightCurrentDate = rightCalendarState.visibleRange.start;
    if (
      newDate.year < rightCurrentDate.year ||
      (newDate.year === rightCurrentDate.year && newDate.month < rightCurrentDate.month)
    ) {
      leftCalendarState.setFocusedDate(newDate);
    } else {
      const closestValidDate = rightCurrentDate.subtract({ months: 1 });
      leftCalendarState.setFocusedDate(closestValidDate);
    }
  };

  const handleRightNavigate = (newDate: CalendarDate) => {
    const leftCurrentDate = leftCalendarState.visibleRange.start;
    if (
      newDate.year > leftCurrentDate.year ||
      (newDate.year === leftCurrentDate.year && newDate.month > leftCurrentDate.month)
    ) {
      rightCalendarState.setFocusedDate(newDate);
    } else {
      const closestValidDate = leftCurrentDate.add({ months: 1 });
      rightCalendarState.setFocusedDate(closestValidDate);
    }
  };

  const isNextDisabled = useMemo(() => {
    return (
      leftDate.year > rightDate.year ||
      (leftDate.year === rightDate.year && leftDate.add({ months: 1 }).month === rightDate.month)
    );
  }, [leftDate, rightDate]);

  const isPrevDisabled = useMemo(() => {
    return (
      rightDate.year < leftDate.year ||
      (rightDate.year === leftDate.year && rightDate.subtract({ months: 1 }).month === leftDate.month)
    );
  }, [leftDate, rightDate]);

  return (
    <div className={clsx("flex w-fit flex-col items-center bg-elevation-background", className)}>
      <div className="flex">
        <div {...leftCalendarAriaProps} ref={leftRef} className="flex flex-col items-center">
          <CalendarSelectHeader
            state={leftCalendarState}
            isNextMonthDisabled={isNextDisabled}
            isNextYearDisabled={isNextDisabled}
            onNavigate={handleLeftNavigate}
            maxDate={rightDate}
          />
          <CalendarGrid
            state={leftCalendarState}
            onApply={onApply}
            shouldCloseOnSelect={false}
            onDateSelection={onDateSelection}
            rangeSelection={rangeSelection}
            onDateHover={onDateHover}
            hoverDate={hoverDate}
            onKeyboardNavigation={handleLeftKeyboardNavigation}
            className="h-64 !w-[304px]"
            calendarSide="left"
          />
        </div>
        <div {...rightCalendarAriaProps} ref={rightRef} className="hidden flex-col items-center t:flex">
          <CalendarSelectHeader
            state={rightCalendarState}
            isPrevMonthDisabled={isPrevDisabled}
            isPrevYearDisabled={isPrevDisabled}
            onNavigate={handleRightNavigate}
            minDate={leftDate}
          />
          <CalendarGrid
            state={rightCalendarState}
            onApply={onApply}
            shouldCloseOnSelect={false}
            onDateSelection={onDateSelection}
            rangeSelection={rangeSelection}
            onDateHover={onDateHover}
            hoverDate={hoverDate}
            onKeyboardNavigation={handleRightKeyboardNavigation}
            className="h-64 !w-[304px]"
            calendarSide="right"
          />
        </div>
      </div>
    </div>
  );
};
