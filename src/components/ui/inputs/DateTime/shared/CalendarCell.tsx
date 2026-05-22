/* eslint-disable jsx-a11y/no-static-element-interactions */
import { isSameDay } from "@internationalized/date";
import { useCalendarCell, AriaCalendarCellProps } from "@react-aria/calendar";
import { useFocusRing } from "@react-aria/focus";
import { mergeProps } from "@react-aria/utils";
import { CalendarState, RangeCalendarState } from "@react-stately/calendar";
import clsx from "clsx";
import { useRef, useMemo, useCallback } from "react";
import { DateValue } from "react-aria";

import { Typography } from "@/components/ui/text/Typography/Typography";

const isRange = (state: CalendarState | RangeCalendarState): state is RangeCalendarState => {
  return "highlightedRange" in state;
};

interface CalendarCellProps extends AriaCalendarCellProps {
  state: CalendarState | RangeCalendarState;
  onApply?: () => void;
  shouldCloseOnSelect?: boolean;
  onDateSelection?: (date: DateValue) => void;
  onDateHover?: (date: DateValue | null) => void;
  rangeSelection?: {
    start: DateValue | null;
    end: DateValue | null;
    isSelecting: boolean;
  };
  hoverDate?: DateValue | null;
  onKeyboardNavigation?: (event: React.KeyboardEvent, date: DateValue) => boolean;
}

export const CalendarCell = ({
  state,
  onApply,
  shouldCloseOnSelect = true,
  onDateSelection,
  onDateHover,
  rangeSelection,
  hoverDate,
  onKeyboardNavigation,
  ...props
}: CalendarCellProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { cellProps, buttonProps, formattedDate, isSelected, isDisabled, isOutsideVisibleRange } = useCalendarCell(
    props,
    state,
    ref,
  );

  const { focusProps } = useFocusRing();

  const onClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      buttonProps.onClick?.(event);

      if (onDateSelection) {
        onDateSelection(props.date);
      }

      if (isSelected && shouldCloseOnSelect) {
        onApply?.();
      }
    },
    [buttonProps, onDateSelection, props.date, isSelected, shouldCloseOnSelect, onApply],
  );

  const selectionState = useMemo(() => {
    let isSelectionStart = false;
    let isSelectionEnd = false;
    let isSelectedCell = false;
    let isInRange = false;
    let isHoverRange = false;
    let isSelectingMode = false;

    if (rangeSelection?.start) {
      isSelectionStart = isSameDay(props.date, rangeSelection.start);
      isSelectionEnd = rangeSelection.end ? isSameDay(props.date, rangeSelection.end) : false;
      isSelectedCell = isSelectionStart || isSelectionEnd;
      isSelectingMode = rangeSelection.isSelecting && !rangeSelection.end;

      // Check if date is in completed range (between start and end, exclusive of endpoints)
      if (rangeSelection.start && rangeSelection.end) {
        const dateValue = props.date;
        const isAfterStart = dateValue.compare(rangeSelection.start) > 0;
        const isBeforeEnd = dateValue.compare(rangeSelection.end) < 0;
        isInRange = isAfterStart && isBeforeEnd;
      }

      // Check for hover range preview during selection
      if (rangeSelection.isSelecting && rangeSelection.start && hoverDate && !rangeSelection.end) {
        const dateValue = props.date;
        const { start } = rangeSelection;
        const end = hoverDate;

        // Ensure proper order for comparison
        const earlierDate = start.compare(end) <= 0 ? start : end;
        const laterDate = start.compare(end) <= 0 ? end : start;

        const isAfterStart = dateValue.compare(earlierDate) > 0;
        const isBeforeEnd = dateValue.compare(laterDate) < 0;
        isHoverRange = isAfterStart && isBeforeEnd;
      }
    } else {
      // Fall back to default state-based selection
      isSelectionStart =
        isRange(state) && state.highlightedRange ? isSameDay(props.date, state.highlightedRange.start) : isSelected;
      isSelectionEnd =
        isRange(state) && state.highlightedRange ? isSameDay(props.date, state.highlightedRange.end) : isSelected;
      isSelectedCell = isSelectionStart || isSelectionEnd || (!isRange(state) && isSelected);
      isInRange = isRange(state) && isSelected && !isSelectionStart && !isSelectionEnd;

      // Check for hover range from the built-in state
      if (isRange(state) && state.highlightedRange && !isSelected) {
        const dateValue = props.date;
        const isAfterStart = dateValue.compare(state.highlightedRange.start) > 0;
        const isBeforeEnd = dateValue.compare(state.highlightedRange.end) < 0;
        isHoverRange = isAfterStart && isBeforeEnd;
      }
    }

    return { isSelectionStart, isSelectionEnd, isSelectedCell, isInRange, isHoverRange, isSelectingMode };
  }, [props.date, rangeSelection, state, isSelected, hoverDate]);

  const handleEvent = <T extends React.MouseEvent<HTMLDivElement> | React.KeyboardEvent<HTMLDivElement>>(
    event: T,
    eventHandler?: React.EventHandler<React.SyntheticEvent>,
  ) => {
    if (isOutsideVisibleRange) {
      state.selectDate(props.date);
      state.setFocusedDate(props.date);
    }
    eventHandler?.(event);
    if (isSelected && shouldCloseOnSelect) {
      onApply?.();
    }
  };

  const onMouseEnter = useCallback(() => {
    if (onDateHover && selectionState.isSelectingMode) {
      onDateHover(props.date);
    }
  }, [onDateHover, selectionState.isSelectingMode, props.date]);

  const onMouseLeave = useCallback(() => {
    if (onDateHover && selectionState.isSelectingMode) {
      onDateHover(null);
    }
  }, [onDateHover, selectionState.isSelectingMode]);

  const cellClassName = useMemo(() => {
    const { isSelectedCell, isInRange, isHoverRange, isSelectingMode, isSelectionStart, isSelectionEnd } =
      selectionState;

    return clsx(
      "mx-auto flex h-10 w-full max-w-10 items-center justify-center rounded-button-rounding p-2",
      "focus:outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-1 focus-visible:outline-interactive-primary-focus",
      "border border-solid border-transparent",
      // Base text colors
      !isSelectedCell && !isOutsideVisibleRange && "text-interactive-text-on-bg",
      !isSelectedCell && isOutsideVisibleRange && "text-interactive-text-disabled",
      // Selected cell styling
      isSelectedCell && !isOutsideVisibleRange && "bg-interactive-primary-idle text-interactive-text-on-inverted",
      // Selection start cell styling
      isSelectedCell && !isOutsideVisibleRange && !rangeSelection?.isSelecting && isSelectionStart && "rounded-r-none",
      // Selection end cell styling
      isSelectedCell && !isOutsideVisibleRange && !rangeSelection?.isSelecting && isSelectionEnd && "rounded-l-none",
      // Disabled state
      isDisabled && !isOutsideVisibleRange && "cursor-default",
      // Disabled cell styling
      isDisabled && "opacity-20",
      // Regular hover state - only for non-selected, non-disabled, visible cells when not in selecting mode
      !isSelectedCell &&
        !isInRange &&
        !isHoverRange &&
        !isSelectingMode &&
        !(isDisabled && !isOutsideVisibleRange) &&
        "[@media(pointer:fine)]:hover:border-elevation-outline-1",
      // Range styling - for dates between start and end
      isInRange && !isOutsideVisibleRange && "!rounded-none !bg-elevation-surface-2 text-interactive-text-pressed",
      // Hover range styling - for potential range during hover
      isHoverRange && !isOutsideVisibleRange && "!rounded-none !bg-elevation-surface-2 text-interactive-text-pressed",
      // Hover state for selecting mode
      !isInRange &&
        !isSelectedCell &&
        isSelectingMode &&
        "hover:bg-interactive-primary-idle hover:text-interactive-text-on-inverted",
      // css only hover effect during selection mode for better performance
      isSelectingMode &&
        !isSelectedCell &&
        !isInRange &&
        !isHoverRange &&
        !isDisabled &&
        !isOutsideVisibleRange &&
        "transition-all duration-75 hover:border-elevation-outline-1",
    );
  }, [selectionState, isOutsideVisibleRange, rangeSelection?.isSelecting, isDisabled]);

  return (
    <td {...cellProps}>
      <div
        ref={ref}
        {...mergeProps(buttonProps, focusProps)}
        aria-disabled={undefined}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        className={cellClassName}
        onClick={(e) => handleEvent(e, onClick)}
        onKeyDown={(e) => handleEvent(e, () => onKeyboardNavigation?.(e, props.date))}
      >
        <Typography as="span" size="label-2" className="block w-6 overflow-hidden text-ellipsis text-center">
          {formattedDate}
        </Typography>
      </div>
    </td>
  );
};
