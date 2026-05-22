import { CalendarDate } from "@internationalized/date";
import { useDateFormatter } from "@react-aria/i18n";
import { CalendarState, RangeCalendarState } from "@react-stately/calendar";
import React, { useMemo } from "react";

import { ArrowDropDownIcon } from "@/assets/icons/general/ArrowDropDown";
import { ChevronLeftIcon } from "@/assets/icons/general/ChevronLeft";
import { ChevronRightIcon } from "@/assets/icons/general/ChevronRight";
import { ChevronsLeftIcon } from "@/assets/icons/general/ChevronsLeft";
import { ChevronsRightIcon } from "@/assets/icons/general/ChevronsRight";
import { InlineIconButton } from "@/components/ui/buttons/InlineIconButton/InlineIconButton";
import { PillButton } from "@/components/ui/buttons/PillButton/PillButton";
import { Select } from "@/components/ui/inputs/Selection/Select/Select";

interface CalendarSelectHeaderProps {
  state: CalendarState | RangeCalendarState;
  isPrevMonthDisabled?: boolean;
  isPrevYearDisabled?: boolean;
  isNextMonthDisabled?: boolean;
  isNextYearDisabled?: boolean;
  offset?: { months: number };
  onNavigate?: (newDate: CalendarDate) => void;
  maxDate?: CalendarDate;
  minDate?: CalendarDate;
}

export const CalendarSelectHeader = ({
  state,
  isPrevMonthDisabled,
  isPrevYearDisabled,
  isNextMonthDisabled,
  isNextYearDisabled,
  offset = { months: 0 },
  onNavigate,
  maxDate,
  minDate,
}: CalendarSelectHeaderProps) => {
  const displayDate = state.visibleRange.start.add(offset);
  const currentMonth = displayDate.month - 1;
  const currentYear = displayDate.year;

  const formatter = useDateFormatter({
    month: "long",
    timeZone: state.timeZone,
  });

  const numMonths = state.focusedDate.calendar.getMonthsInYear(state.focusedDate);

  const MONTHS = useMemo(() => {
    const months: string[] = [];
    for (let i = 1; i <= numMonths; i++) {
      const date = state.focusedDate.set({ month: i });
      months.push(formatter.format(date.toDate(state.timeZone)));
    }
    return months;
  }, [formatter, numMonths, state.focusedDate, state.timeZone]);

  const years = Array.from({ length: 201 }, (_, i) => currentYear - 100 + i);

  const getAvailableMonths = () => {
    return MONTHS.map((month, i) => {
      const monthDate = displayDate.set({ month: i + 1 });
      let isDisabled = false;

      if (maxDate) {
        isDisabled =
          monthDate.year > maxDate.year || (monthDate.year === maxDate.year && monthDate.month >= maxDate.month);
      }

      if (minDate) {
        isDisabled =
          monthDate.year < minDate.year || (monthDate.year === minDate.year && monthDate.month <= minDate.month);
      }

      return { month, value: i, isDisabled };
    });
  };

  const getAvailableYears = () => {
    return years.map((year) => {
      let isDisabled = false;

      if (maxDate) {
        isDisabled = year > maxDate.year || (year === maxDate.year && displayDate.month >= maxDate.month);
      }

      if (minDate && !isDisabled) {
        isDisabled = year < minDate.year || (year === minDate.year && displayDate.month <= minDate.month);
      }

      return { year, isDisabled };
    });
  };

  const availableMonths = getAvailableMonths();
  const availableYears = getAvailableYears();

  const handleMonthChange = (value: number | null) => {
    if (!value) {
      return;
    }
    const newMonth = value + 1;
    const newDate = displayDate.set({ month: newMonth });
    onNavigate?.(newDate);
  };

  const handleYearChange = (value: number | null) => {
    if (!value) {
      return;
    }

    const newYear = value;
    const newDate = displayDate.set({ year: newYear });
    onNavigate?.(newDate);
  };

  const handlePrevMonth = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newDate = displayDate.subtract({ months: 1 });
    onNavigate?.(newDate);
  };

  const handleNextMonth = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newDate = displayDate.add({ months: 1 });
    onNavigate?.(newDate);
  };

  const handlePrevYear = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newDate = displayDate.subtract({ years: 1 });
    onNavigate?.(newDate);
  };

  const handleNextYear = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newDate = displayDate.add({ years: 1 });
    onNavigate?.(newDate);
  };

  return (
    <div className="flex w-full items-center justify-between gap-3 border-b border-solid border-elevation-outline-1 px-3 py-2-5">
      <div className="flex items-center">
        <InlineIconButton
          isDisabled={isPrevYearDisabled}
          onClick={handlePrevYear}
          icon={ChevronsLeftIcon}
          label="Previous year"
        />
        <InlineIconButton
          isDisabled={isPrevMonthDisabled}
          onClick={handlePrevMonth}
          icon={ChevronLeftIcon}
          label="Previous month"
        />
      </div>

      <div className="flex gap-2">
        <Select
          label="Month"
          hideLabel
          customTrigger={<PillButton icon={ArrowDropDownIcon}>{MONTHS[currentMonth]}</PillButton>}
          ignoreTriggerWidth
          items={availableMonths
            .map(({ month, value, isDisabled }) => ({
              label: month,
              id: value,
              isDisabled,
            }))
            .filter(({ isDisabled }) => !isDisabled)}
          value={currentMonth}
          onChange={handleMonthChange}
        />
        <Select
          label="Year"
          hideLabel
          customTrigger={<PillButton icon={ArrowDropDownIcon}>{currentYear.toString()}</PillButton>}
          items={availableYears
            .map(({ year, isDisabled }) => ({
              label: year.toString(),
              id: year,
              isDisabled,
            }))
            .filter(({ isDisabled }) => !isDisabled)}
          value={currentYear}
          onChange={handleYearChange}
        />
      </div>

      <div className="flex items-center">
        <InlineIconButton
          isDisabled={isNextMonthDisabled}
          onClick={handleNextMonth}
          icon={ChevronRightIcon}
          label="Next month"
        />
        <InlineIconButton
          isDisabled={isNextYearDisabled}
          onClick={handleNextYear}
          icon={ChevronsRightIcon}
          label="Next year"
        />
      </div>
    </div>
  );
};
