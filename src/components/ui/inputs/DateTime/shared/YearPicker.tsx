import { today } from "@internationalized/date";
import { useDateFormatter } from "@react-aria/i18n";
import { CalendarState, RangeCalendarState } from "@react-stately/calendar";
import clsx from "clsx";
import { useMemo } from "react";
import { Key, ListBox, ListBoxItem } from "react-aria-components";

import { Typography } from "@/components/ui/text/Typography/Typography";
import { useScrollableListBox } from "@/hooks/useScrollableListBox";

interface YearPickerProps {
  state: CalendarState | RangeCalendarState;
  onSelectionChange: (key: Set<Key>) => void;
}

export const YearPicker = ({ state, onSelectionChange }: YearPickerProps) => {
  const formatter = useDateFormatter({
    year: "numeric",
    timeZone: state.timeZone,
  });

  const years = useMemo(() => {
    const arr: { value: number; formatted: string }[] = [];
    for (let i = -100; i <= 100; i++) {
      const date = today(state.timeZone).add({ years: i });
      arr.push({
        value: date.year,
        formatted: formatter.format(date.toDate(state.timeZone)),
      });
    }

    return arr;
  }, [state.timeZone, formatter]);

  const isYearDisabled = (year: number) => {
    if (state.minValue && year < state.minValue.year) {
      return true;
    }
    if (state.maxValue && year > state.maxValue.year) {
      return true;
    }
    return false;
  };

  const selectedYear = years.findIndex((year) => year.value === state.focusedDate.year);

  const { ref } = useScrollableListBox();

  return (
    <ListBox
      ref={ref}
      autoFocus
      aria-label="Year"
      selectionMode="single"
      selectedKeys={[selectedYear]}
      onSelectionChange={(key) => {
        if (key === "all") {
          return;
        }

        const index = [...key][0];

        if (typeof index === "number") {
          const date = state.focusedDate.set({ year: years[index].value });
          state.setFocusedDate(date);
        }

        onSelectionChange(key);
      }}
      className="h-80 max-h-full min-h-0 w-full shrink-0 overflow-y-auto t:h-72 t:w-80"
    >
      {years.map((year, index) => {
        const isDisabled = isYearDisabled(year.value);
        return (
          <ListBoxItem
            key={index} // eslint-disable-line react/no-array-index-key
            id={index}
            textValue={year.formatted}
            isDisabled={isDisabled}
            className={clsx(
              "flex px-4 py-2 text-interactive-text-on-bg outline-none",
              "border-b border-solid border-elevation-outline-1 bg-elevation-background last:border-b-0",
              "hover:text-interactive-text-hover",
              "selected:bg-interactive-primary-idle selected:text-interactive-text-on-inverted",
              "focus-visible:bg-interactive-primary-focus focus-visible:text-interactive-text-on-inverted",
              isDisabled ? "cursor-default opacity-50" : "cursor-pointer",
            )}
          >
            <Typography as="span" size="label-2">
              {year.formatted}
            </Typography>
          </ListBoxItem>
        );
      })}
    </ListBox>
  );
};
