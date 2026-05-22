import { useCalendar } from "@react-aria/calendar";
import { CalendarState, CalendarStateOptions } from "@react-stately/calendar";
import clsx from "clsx";
import { useState } from "react";
import { DatePickerState } from "react-stately";

import { CalendarGrid } from "@/components/ui/inputs/DateTime/shared/CalendarGrid";
import { CalendarHeader } from "@/components/ui/inputs/DateTime/shared/CalendarHeader";
import { MonthPicker } from "@/components/ui/inputs/DateTime/shared/MonthPicker";
import { TimePickerForm } from "@/components/ui/inputs/DateTime/shared/TimePickerForm";
import { YearPicker } from "@/components/ui/inputs/DateTime/shared/YearPicker";

type DateTimeCalendarProps =
  | { includesTime?: false; datePickerState?: never; hourCycle?: never }
  | { includesTime: true; datePickerState: DatePickerState; hourCycle?: 12 | 24 };

type CalendarProps = DateTimeCalendarProps & {
  className?: string;
  state: CalendarState;
  calendarProps: Omit<CalendarStateOptions, "locale" | "createCalendar">;
  onApply: () => void;
};

export type ToggleState = "month" | "year" | "time";

export const Calendar = ({ className, includesTime, datePickerState, hourCycle, onApply, ...props }: CalendarProps) => {
  const [toggleState, setToggleState] = useState<ToggleState | null>(null);

  const { calendarProps, prevButtonProps, nextButtonProps } = useCalendar(props.calendarProps, props.state);

  const handleDateChange = () => {
    if (includesTime && !datePickerState.value) {
      setToggleState("time");
    } else {
      onApply();
    }
  };

  const getContent = () => {
    if (!toggleState) {
      return <CalendarGrid state={props.state} onApply={handleDateChange} />;
    }

    if (toggleState === "month") {
      return <MonthPicker state={props.state} onSelectionChange={() => setToggleState(null)} />;
    }

    if (toggleState === "year") {
      return <YearPicker state={props.state} onSelectionChange={() => setToggleState(null)} />;
    }

    if (toggleState === "time" && includesTime) {
      return (
        <div className="flex h-72 w-80 items-center justify-center">
          <TimePickerForm datePickerState={datePickerState} />
        </div>
      );
    }

    return null;
  };

  return (
    <div {...calendarProps} className={clsx("flex min-h-0 w-full flex-col items-center", className)}>
      <CalendarHeader
        calendarState={props.state}
        datePickerState={datePickerState}
        prevButtonProps={prevButtonProps}
        nextButtonProps={nextButtonProps}
        includesTime={includesTime}
        hourCycle={hourCycle}
        toggleState={toggleState}
        setToggleState={setToggleState}
      />
      <div
        className={clsx("flex min-h-0 w-full flex-1 flex-col items-center", toggleState !== "year" && "pb-8 t:pb-0")}
      >
        {getContent()}
      </div>
    </div>
  );
};
