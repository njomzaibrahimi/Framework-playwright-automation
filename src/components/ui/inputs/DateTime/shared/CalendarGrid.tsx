import { useCalendarGrid, AriaCalendarGridProps } from "@react-aria/calendar";
import { CalendarState, RangeCalendarState } from "@react-stately/calendar";
import clsx from "clsx";
import { DateValue } from "react-aria";

import { CalendarCell } from "@/components/ui/inputs/DateTime/shared/CalendarCell";
import { Typography } from "@/components/ui/text/Typography/Typography";

const WEEK_INDICES = [0, 1, 2, 3, 4, 5];

interface CalendarGridProps extends AriaCalendarGridProps {
  state: CalendarState | RangeCalendarState;
  onApply?: () => void;
  offset?: { months?: number };
  shouldCloseOnSelect?: boolean;
  onDateSelection?: (date: DateValue, calendarSide?: "left" | "right") => void;
  onDateHover?: (date: DateValue | null) => void;
  rangeSelection?: {
    start: DateValue | null;
    end: DateValue | null;
    isSelecting: boolean;
  };
  hoverDate?: DateValue | null;
  className?: string;
  onKeyboardNavigation?: (event: React.KeyboardEvent, date: DateValue) => boolean;
  calendarSide?: "left" | "right";
}

export const CalendarGrid = ({
  state,
  onApply,
  shouldCloseOnSelect,
  offset = {},
  onDateSelection,
  onDateHover,
  rangeSelection,
  hoverDate,
  onKeyboardNavigation,
  className,
  calendarSide,
  ...props
}: CalendarGridProps) => {
  const { gridProps, headerProps, weekDays } = useCalendarGrid({ ...props, weekdayStyle: "short" }, state);

  const startDate = state.visibleRange.start.add(offset);

  const handleDateSelection = (date: DateValue) => {
    onDateSelection?.(date, calendarSide);
  };

  return (
    <div className={clsx("h-72 w-full px-3 py-1 t:w-80", className)}>
      <table {...gridProps} cellPadding="0" className="w-full">
        <thead {...headerProps}>
          <tr>
            {weekDays.map((day) => (
              <th key={day}>
                <Typography size="label-2" className="bg-elevation-background py-2 text-interactive-text-on-bg">
                  {day.substring(0, 2)}
                </Typography>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {WEEK_INDICES.map((weekIndex) => (
            <tr key={weekIndex}>
              {state.getDatesInWeek(weekIndex, startDate).map((date, i) =>
                date ? (
                  <CalendarCell
                    // eslint-disable-next-line react/no-array-index-key
                    key={i}
                    state={state}
                    date={date}
                    onApply={onApply}
                    shouldCloseOnSelect={shouldCloseOnSelect}
                    onDateSelection={handleDateSelection}
                    onDateHover={onDateHover}
                    rangeSelection={rangeSelection}
                    hoverDate={hoverDate}
                    onKeyboardNavigation={onKeyboardNavigation}
                  />
                ) : (
                  // eslint-disable-next-line react/no-array-index-key
                  <td key={i} />
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
