import { useDateFormatter } from "@react-aria/i18n";
import { CalendarState, RangeCalendarState } from "@react-stately/calendar";
import clsx from "clsx";
import { Key, ListBox, ListBoxItem } from "react-aria-components";

import { Typography } from "@/components/ui/text/Typography/Typography";

export interface MonthPickerProps {
  state: CalendarState | RangeCalendarState;
  onSelectionChange: (key: Set<Key>) => void;
}

export const MonthPicker = ({ state, onSelectionChange }: MonthPickerProps) => {
  const formatter = useDateFormatter({
    month: "long",
    timeZone: state.timeZone,
  });

  const numMonths = state.focusedDate.calendar.getMonthsInYear(state.focusedDate);

  const getMonths = () => {
    const months: string[] = [];
    for (let i = 1; i <= numMonths; i++) {
      const date = state.focusedDate.set({ month: i });
      months.push(formatter.format(date.toDate(state.timeZone)));
    }
    return months;
  };

  const isMonthDisabled = (month: number) => {
    if (state.minValue && state.focusedDate.set({ month }) < state.minValue) {
      return true;
    }
    if (state.maxValue && state.focusedDate.set({ month }) > state.maxValue) {
      return true;
    }
    return false;
  };

  return (
    <ListBox
      autoFocus
      aria-label="Month"
      selectionMode="single"
      layout="grid"
      selectedKeys={[state.focusedDate.month]}
      onSelectionChange={(key) => {
        if (key === "all") {
          return;
        }

        const index = [...key][0];

        if (typeof index === "number") {
          const date = state.focusedDate.set({ month: [...key][0] as number });
          state.setFocusedDate(date);
        }

        onSelectionChange(key);
      }}
      className="grid size-full min-h-72 grid-cols-3 grid-rows-4 gap-2 p-3 t:w-80"
    >
      {getMonths().map((month, index) => {
        const isDisabled = isMonthDisabled(index + 1);
        return (
          <ListBoxItem
            key={month}
            id={index + 1}
            textValue={month}
            isDisabled={isDisabled}
            className={clsx(
              "flex items-center justify-center text-interactive-text-on-bg",
              "rounded-button-rounding border border-solid border-elevation-outline-1 bg-elevation-background",
              "hover:text-interactive-text-hover",
              "selected:border-interactive-primary-idle selected:bg-interactive-primary-idle selected:text-interactive-text-on-inverted",
              "focus:outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-1 focus-visible:outline-interactive-primary-focus",
              isDisabled ? "cursor-default opacity-50" : "cursor-pointer",
            )}
          >
            <Typography as="span" size="label-2">
              {month}
            </Typography>
          </ListBoxItem>
        );
      })}
    </ListBox>
  );
};
