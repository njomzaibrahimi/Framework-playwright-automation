import {
  CalendarDate,
  createCalendar,
  endOfMonth,
  endOfWeek,
  endOfYear,
  getLocalTimeZone,
  startOfMonth,
  startOfWeek,
  startOfYear,
  today,
  toCalendarDate,
} from "@internationalized/date";
import { mergeRefs } from "@react-aria/utils";
import { RangeValue } from "@react-types/shared";
import clsx from "clsx";
import { DateTime } from "luxon";
import { useRef, useState, useCallback } from "react";
import { DateValue, useDateRangePicker, useLocale } from "react-aria";
import { Button as AriaButton } from "react-aria-components";
import { Controller, FieldValues } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { DateRangePickerStateOptions, useDateRangePickerState, useRangeCalendarState } from "react-stately";

import { DatePickerInput } from "@/components/ui/inputs/DateTime/shared/DatePickerInput";
import { DateTimeDialog } from "@/components/ui/inputs/DateTime/shared/DateTimeDialog";
import { DateTimeDialogFooter } from "@/components/ui/inputs/DateTime/shared/DateTimeDialogFooter";
import { RangeCalendar } from "@/components/ui/inputs/DateTime/shared/RangeCalendar";
import { DateTimeUtils } from "@/components/ui/inputs/DateTime/shared/date-time.utils";
import { FormField, FormFieldProps } from "@/components/ui/inputs/FormField/FormField";
import { ControlProps } from "@/components/ui/inputs/shared/form.types";
import { InputVariantProps } from "@/components/ui/inputs/shared/input.cva";
import { Typography } from "@/components/ui/text/Typography/Typography";
import { UIConfig } from "@/components/ui/uiConfig.context";

// Workaround for bug in React Aria (https://github.com/adobe/react-spectrum/issues/3256#issuecomment-1825942096)
const PLACEHOLDER_VALUE = new CalendarDate(2024, 1, 1);

type DateRangePickerBaseProps = FormFieldProps &
  Omit<DateRangePickerStateOptions<CalendarDate>, "granularity" | "shouldCloseOnSelect"> & {
    ref?: React.Ref<HTMLDivElement>;
    disableDropdown?: boolean;
    isClearable?: boolean;
    hideSidebar?: boolean;
    className?: string;
  } & InputVariantProps;

interface DateRange {
  start: DateValue;
  end: DateValue;
}

interface DatePreset {
  label: string;
  getValue: () => DateRange;
}

const DateRangePickerBase = (props: DateRangePickerBaseProps) => {
  const ui = UIConfig.useConfig();
  const { t } = useTranslation();
  const {
    ref,
    label,
    tooltipText,
    helperText,
    isRequired,
    rightContent,
    isDisabled,
    headerClassName,
    errorClassName,
    hideFormFieldElements,
    error,
    onChange,
    value,
    disableDropdown,
    className,
    hideSidebar,
    hideLabel = ui.input.hideLabel,
    variant = ui.input.variant,
    isClearable = ui.input.isClearable,
    ...rest
  } = props;

  const [validationRangeError, setValidationRangeError] = useState<string | undefined>();

  const dialogState = useDateRangePickerState({ ...rest, value, shouldCloseOnSelect: false });
  const state = useDateRangePickerState({
    ...rest,
    value,
    onChange: (newValue) => {
      if (isValidRange(newValue)) {
        return;
      }

      onChange?.(newValue);
      handleCalendarStatesChange(newValue);
    },
    shouldCloseOnSelect: false,
  });

  const dateRangePickerRef = useRef<HTMLDivElement>(null);

  const { groupProps, labelProps, startFieldProps, endFieldProps, buttonProps, dialogProps } = useDateRangePicker(
    { ...rest, label },
    state,
    dateRangePickerRef,
  );
  const { calendarProps } = useDateRangePicker({ ...rest, label }, dialogState, dateRangePickerRef);

  const { locale } = useLocale();

  const formFieldProps: FormFieldProps = {
    error: error || validationRangeError,
    label,
    tooltipText,
    helperText,
    isRequired,
    rightContent,
    hideFormFieldElements: hideFormFieldElements || variant === "inline",
    hideLabel,
    isDisabled,
    headerClassName,
    errorClassName,
  };

  const leftCalendarState = useRangeCalendarState({
    ...calendarProps,
    locale,
    createCalendar,
    pageBehavior: "single",
    visibleDuration: { months: 1 },
    minValue: undefined,
    maxValue: undefined,
  });

  const rightCalendarState = useRangeCalendarState({
    ...calendarProps,
    locale,
    createCalendar,
    pageBehavior: "single",
    visibleDuration: { months: 1 },
    defaultFocusedValue: today(getLocalTimeZone()).add({ months: 1 }),
    minValue: undefined,
    maxValue: undefined,
  });

  const [activePreset, setActivePreset] = useState<string | null>(null);
  const [rangeSelection, setRangeSelection] = useState<{
    start: DateValue | null;
    end: DateValue | null;
    isSelecting: boolean;
  }>({
    start: value?.start || null,
    end: value?.end || null,
    isSelecting: false,
  });

  const [hoverDate, setHoverDate] = useState<DateValue | null>(null);

  const isValidRange = useCallback(
    (newValue: RangeValue<DateValue> | null) => {
      if (newValue?.start && newValue?.end) {
        const startDate = newValue.start;
        const endDate = newValue.end;

        if (endDate.compare(startDate) < 0) {
          setValidationRangeError(t("ui.datePicker.errors.endDateBeforeStart"));
          return true;
        }
        setValidationRangeError(undefined);
      } else {
        setValidationRangeError(undefined);
      }
      return false;
    },
    [t],
  );

  const handleCalendarStatesChange = (newValue: RangeValue<DateValue> | null) => {
    if (newValue) {
      if (isValidRange(newValue)) {
        return;
      }

      dialogState.setValue(newValue);

      const startDate = newValue.start as CalendarDate;
      const endDate = newValue.end as CalendarDate;

      leftCalendarState.setFocusedDate(startDate);

      if (startDate.year === endDate.year && startDate.month === endDate.month) {
        rightCalendarState.setFocusedDate(startDate.add({ months: 1 }));
      } else {
        rightCalendarState.setFocusedDate(endDate);
      }

      leftCalendarState.setValue(newValue);
      rightCalendarState.setValue(newValue);
      setRangeSelection({
        start: newValue.start,
        end: newValue.end,
        isSelecting: false,
      });
      setHoverDate(null);
      setActivePreset(null);
    } else {
      setValidationRangeError(undefined);
      dialogState.setValue(null);
      leftCalendarState.setValue(null);
      rightCalendarState.setValue(null);
      setRangeSelection({
        start: null,
        end: null,
        isSelecting: false,
      });
      setHoverDate(null);
      setActivePreset(null);
    }
  };

  const throttledSetHoverDate = useCallback((date: DateValue | null) => {
    requestAnimationFrame(() => {
      setHoverDate(date);
    });
  }, []);

  const handleDateHover = useCallback(
    (date: DateValue | null) => {
      if (rangeSelection.isSelecting && rangeSelection.start) {
        throttledSetHoverDate(date);
      }
    },
    [rangeSelection.isSelecting, rangeSelection.start, throttledSetHoverDate],
  );

  const handleDateSelection = useCallback(
    (date: DateValue, calendarSide?: "left" | "right") => {
      if (calendarSide) {
        const currentState = calendarSide === "left" ? leftCalendarState : rightCalendarState;
        const currentVisibleMonth = currentState.visibleRange.start;

        if (date.month !== currentVisibleMonth.month || date.year !== currentVisibleMonth.year) {
          if (calendarSide === "left") {
            leftCalendarState.setFocusedDate(date as CalendarDate);
            rightCalendarState.setFocusedDate((date as CalendarDate).add({ months: 1 }));
          } else {
            rightCalendarState.setFocusedDate(date as CalendarDate);
            leftCalendarState.setFocusedDate((date as CalendarDate).subtract({ months: 1 }));
          }
        }
      }

      if (!rangeSelection.isSelecting || !rangeSelection.start) {
        setRangeSelection({
          start: date,
          end: null,
          isSelecting: true,
        });
        setHoverDate(null);
        leftCalendarState.setValue(null);
        rightCalendarState.setValue(null);
      } else {
        const { start } = rangeSelection;
        const end = date;

        const finalStart = start.compare(end) <= 0 ? start : end;
        const finalEnd = start.compare(end) <= 0 ? end : start;

        const newRange = { start: finalStart, end: finalEnd };

        leftCalendarState.setValue(newRange);
        rightCalendarState.setValue(newRange);
        dialogState.setValue(newRange);

        setRangeSelection({
          start: finalStart,
          end: finalEnd,
          isSelecting: false,
        });
        setHoverDate(null);

        setActivePreset(null);
      }
    },
    [rangeSelection, leftCalendarState, rightCalendarState, dialogState],
  );

  const handleKeyboardNavigation = useCallback(
    (event: React.KeyboardEvent, date: DateValue, calendarSide: "left" | "right") => {
      const currentState = calendarSide === "left" ? leftCalendarState : rightCalendarState;
      const otherState = calendarSide === "left" ? rightCalendarState : leftCalendarState;

      let shouldPreventDefault = false;
      switch (event.key) {
        case "ArrowRight": {
          const nextDate = date.add({ days: 1 });
          const currentMonth = currentState.visibleRange.start;
          const otherMonth = otherState.visibleRange.start;

          if (calendarSide === "left" && nextDate.month !== currentMonth.month) {
            if (nextDate.year === otherMonth.year && nextDate.month === otherMonth.month) {
              otherState.setFocusedDate(nextDate as CalendarDate);
              shouldPreventDefault = true;
            } else {
              rightCalendarState.setFocusedDate(nextDate as CalendarDate);
              shouldPreventDefault = true;
            }
          }
          break;
        }

        case "ArrowLeft": {
          const prevDate = date.subtract({ days: 1 });
          const currentMonth = currentState.visibleRange.start;
          const otherMonth = otherState.visibleRange.start;

          if (calendarSide === "right" && prevDate.month !== currentMonth.month) {
            if (prevDate.year === otherMonth.year && prevDate.month === otherMonth.month) {
              otherState.setFocusedDate(prevDate as CalendarDate);
              shouldPreventDefault = true;
            } else {
              leftCalendarState.setFocusedDate(prevDate as CalendarDate);
              shouldPreventDefault = true;
            }
          }
          break;
        }

        case "ArrowDown": {
          const nextWeekDate = date.add({ weeks: 1 });
          const currentMonth = currentState.visibleRange.start;
          const otherMonth = otherState.visibleRange.start;

          if (calendarSide === "left" && nextWeekDate.month !== currentMonth.month) {
            if (nextWeekDate.year === otherMonth.year && nextWeekDate.month === otherMonth.month) {
              otherState.setFocusedDate(nextWeekDate as CalendarDate);
              shouldPreventDefault = true;
            } else {
              rightCalendarState.setFocusedDate(nextWeekDate as CalendarDate);
              shouldPreventDefault = true;
            }
          }
          break;
        }

        case "ArrowUp": {
          const prevWeekDate = date.subtract({ weeks: 1 });
          const currentMonth = currentState.visibleRange.start;
          const otherMonth = otherState.visibleRange.start;

          if (calendarSide === "right" && prevWeekDate.month !== currentMonth.month) {
            if (prevWeekDate.year === otherMonth.year && prevWeekDate.month === otherMonth.month) {
              otherState.setFocusedDate(prevWeekDate as CalendarDate);
              shouldPreventDefault = true;
            } else {
              leftCalendarState.setFocusedDate(prevWeekDate as CalendarDate);
              shouldPreventDefault = true;
            }
          }
          break;
        }

        case "Enter":
        case " ": {
          handleDateSelection(date);
          shouldPreventDefault = true;
          break;
        }

        case "Escape": {
          setRangeSelection({
            start: null,
            end: null,
            isSelecting: false,
          });
          setHoverDate(null);
          shouldPreventDefault = true;
          break;
        }

        default:
          break;
      }

      if (shouldPreventDefault) {
        event.preventDefault();
        event.stopPropagation();
      }

      return shouldPreventDefault;
    },
    [leftCalendarState, rightCalendarState, handleDateSelection],
  );

  const syncCalendarStates = useCallback(
    (newValue: DateRange | null) => {
      if (isValidRange(newValue)) {
        return;
      }

      leftCalendarState.setValue(newValue);
      rightCalendarState.setValue(newValue);
      dialogState.setValue(newValue);

      if (newValue) {
        setRangeSelection({
          start: newValue.start,
          end: newValue.end,
          isSelecting: false,
        });
      } else {
        setRangeSelection({
          start: null,
          end: null,
          isSelecting: false,
        });
      }

      setHoverDate(null);
    },
    [isValidRange, leftCalendarState, rightCalendarState, dialogState],
  );

  const onApply = () => {
    const valueToApply =
      rangeSelection.start && rangeSelection.end
        ? { start: rangeSelection.start, end: rangeSelection.end }
        : dialogState.value;

    if (valueToApply) {
      state.setValue(valueToApply as DateRange);
    }
    state.toggle();
  };

  const onTodayPress = () => {
    const todayDate = today(getLocalTimeZone());
    leftCalendarState.setFocusedDate(todayDate);
    rightCalendarState.setFocusedDate(todayDate.add({ months: 1 }));
  };

  const onOpenChange = (isOpen: boolean) => {
    state.toggle();
    if (!isOpen) {
      if (state.value) {
        dialogState.setValue(state.value as DateRange);
        leftCalendarState.setValue(state.value as DateRange);
        rightCalendarState.setValue(state.value as DateRange);

        const startDate = (state.value.start as CalendarDate) || today(getLocalTimeZone());
        const endDate = (state.value.end as CalendarDate) || today(getLocalTimeZone()).add({ months: 1 });

        leftCalendarState.setFocusedDate(startDate);

        if (startDate.year === endDate.year && startDate.month === endDate.month) {
          rightCalendarState.setFocusedDate(startDate.add({ months: 1 }));
        } else {
          rightCalendarState.setFocusedDate(endDate);
        }

        setRangeSelection({
          start: state.value.start,
          end: state.value.end,
          isSelecting: false,
        });
      }
    }
  };

  const todayDate = today(getLocalTimeZone());

  const getThisWeekRange = (): DateRange => {
    const start = startOfWeek(todayDate, locale);
    const end = endOfWeek(todayDate, locale);
    return { start, end };
  };

  const getLastWeekRange = (): DateRange => {
    const thisWeekStart = startOfWeek(todayDate, locale);
    const lastWeekStart = thisWeekStart.subtract({ weeks: 1 });
    const lastWeekEnd = thisWeekStart.subtract({ days: 1 });
    return { start: lastWeekStart, end: lastWeekEnd };
  };

  const getThisAndLastWeekRange = (): DateRange => {
    const thisWeekEnd = endOfWeek(todayDate, locale);
    const lastWeekStart = startOfWeek(todayDate, locale).subtract({ weeks: 1 });
    return { start: lastWeekStart, end: thisWeekEnd };
  };

  const getThisMonthRange = (): DateRange => {
    const start = startOfMonth(todayDate);
    const end = endOfMonth(todayDate);
    return { start, end };
  };

  const getThisAndLastMonthRange = (): DateRange => {
    const thisMonthEnd = endOfMonth(todayDate);
    const lastMonthStart = startOfMonth(todayDate).subtract({ months: 1 });
    return { start: lastMonthStart, end: thisMonthEnd };
  };

  const presets: DatePreset[] = [
    { label: t("ui.datePicker.presets.thisWeek"), getValue: getThisWeekRange },
    { label: t("ui.datePicker.presets.lastWeek"), getValue: getLastWeekRange },
    { label: t("ui.datePicker.presets.thisAndLastWeek"), getValue: getThisAndLastWeekRange },
    { label: t("ui.datePicker.presets.thisMonth"), getValue: getThisMonthRange },
    { label: t("ui.datePicker.presets.thisAndLastMonth"), getValue: getThisAndLastMonthRange },
    { label: t("ui.datePicker.presets.thisYear"), getValue: () => ({ start: startOfYear(todayDate), end: todayDate }) },
    {
      label: t("ui.datePicker.presets.lastYear"),
      getValue: () => ({
        start: startOfYear(todayDate.subtract({ years: 1 })),
        end: endOfYear(todayDate.subtract({ years: 1 })),
      }),
    },
    {
      label: t("ui.datePicker.presets.thisAndLastYear"),
      getValue: () => ({ start: startOfYear(todayDate.subtract({ years: 1 })), end: todayDate }),
    },
    { label: t("ui.datePicker.presets.soFar"), getValue: () => ({ start: startOfYear(todayDate), end: todayDate }) },
  ];

  const selectPreset = (preset: DatePreset) => {
    setActivePreset(preset.label);
    const presetValue = preset.getValue();
    syncCalendarStates(presetValue);

    const startDate = presetValue.start as CalendarDate;
    leftCalendarState.setFocusedDate(startDate);

    const endDate = presetValue.end as CalendarDate;
    const monthsDifference = (endDate.year - startDate.year) * 12 + (endDate.month - startDate.month);

    if (monthsDifference > 2) {
      rightCalendarState.setFocusedDate(endDate);
    } else {
      const rightCalendarMonth = startDate.add({ months: 1 });
      rightCalendarState.setFocusedDate(rightCalendarMonth);
    }
  };

  return (
    <FormField
      {...formFieldProps}
      labelProps={labelProps}
      className={clsx("relative inline-flex w-full flex-col text-left", className)}
    >
      <DatePickerInput
        ref={mergeRefs(ref, dateRangePickerRef)}
        groupProps={groupProps}
        fieldProps={{ ...startFieldProps, placeholderValue: PLACEHOLDER_VALUE }}
        endFieldProps={{ ...endFieldProps, placeholderValue: PLACEHOLDER_VALUE }}
        buttonProps={buttonProps}
        isDisabled={isDisabled}
        isInvalid={!!error}
        disableDropdown={disableDropdown}
        variant={variant}
        isClearable={isClearable}
      />
      <DateTimeDialog
        hideSidebar={hideSidebar}
        sidebar={
          <div className="flex w-full flex-row overflow-auto border-solid border-elevation-outline-1 [-ms-overflow-style:none] [scrollbar-width:none] t:w-[156px] t:flex-col t:border-r [&::-webkit-scrollbar]:hidden">
            {presets.map((preset, index) => (
              <AriaButton
                key={preset.label}
                onClick={() => selectPreset(preset)}
                className={clsx("w-full px-2 py-1 text-left t:h-[42px] t:px-4 t:py-2", {
                  "hover:bg-elevation-background": activePreset !== preset.label,
                  "bg-interactive-primary-idle text-interactive-primary-on": activePreset === preset.label,
                  "border-elevation-outline-1 t:border-b": presets.length - 1 !== index,
                })}
              >
                <Typography size="label-2" as="span" className="whitespace-nowrap text-[11px] t:text-label-2">
                  {preset.label}
                </Typography>
              </AriaButton>
            ))}
          </div>
        }
        footer={
          <DateTimeDialogFooter
            isValid={!dialogState.isInvalid && !!dialogState.value}
            onTodayPress={onTodayPress}
            onApply={onApply}
          />
        }
        label={label}
        triggerRef={dateRangePickerRef}
        dialogProps={dialogProps}
        isOpen={state.isOpen}
        onOpenChange={onOpenChange}
      >
        <div className="mb-4 flex max-w-[804px] t:mb-0">
          <div className="flex flex-1 justify-center">
            <RangeCalendar
              leftCalendarState={leftCalendarState}
              rightCalendarState={rightCalendarState}
              calendarProps={calendarProps}
              onApply={onApply}
              onRangeChange={syncCalendarStates}
              onDateSelection={handleDateSelection}
              onDateHover={handleDateHover}
              rangeSelection={rangeSelection}
              hoverDate={hoverDate}
              onKeyboardNavigation={handleKeyboardNavigation}
            />
          </div>
        </div>
      </DateTimeDialog>
    </FormField>
  );
};

export type DateRangePickerProps = Omit<DateRangePickerBaseProps, "value" | "onChange" | "minValue" | "maxValue"> & {
  value?: { start: string | null; end: string | null } | null;
  onChange?: (value: { start: string | null; end: string | null } | null) => void;
  fullIso?: boolean;
  minValue?: DateValue | string;
  maxValue?: DateValue | string;
};

export type ControlledDateRangePickerProps<TFieldValues extends FieldValues> = ControlProps<
  DateRangePickerProps,
  TFieldValues
>;

export const DateRangePicker = <TFieldValues extends FieldValues>({
  fullIso = true,
  minValue,
  maxValue,
  ...props
}: ControlledDateRangePickerProps<TFieldValues>) => {
  const formatDateRange = (
    range: RangeValue<CalendarDate> | null,
  ): { start: string | null; end: string | null } | null => {
    if (!range?.start || !range?.end) {
      return null;
    }
    const startDate = DateTimeUtils.fromDateValueToLocal(range.start);
    const endDate = DateTimeUtils.fromDateValueToLocal(range.end);
    return {
      start: fullIso ? startDate.toISOString() : DateTime.fromJSDate(startDate).toISODate(),
      end: fullIso ? endDate.toISOString() : DateTime.fromJSDate(endDate).toISODate(),
    };
  };

  const parseDateRange = (
    formattedRange?: { start: string | null; end: string | null } | null,
  ): RangeValue<CalendarDate> | null | undefined => {
    if (!formattedRange?.start || !formattedRange?.end) {
      return formattedRange as null | undefined;
    }
    const startDate = DateTime.fromISO(formattedRange.start).toJSDate();
    const endDate = DateTime.fromISO(formattedRange.end).toJSDate();
    const startZonedDateTime = DateTimeUtils.fromLocalToZonedDateTime(startDate);
    const endZonedDateTime = DateTimeUtils.fromLocalToZonedDateTime(endDate);
    return {
      start: toCalendarDate(startZonedDateTime),
      end: toCalendarDate(endZonedDateTime),
    };
  };

  const parseCalendarDate = (formattedDate?: string | null): CalendarDate | null | undefined => {
    if (formattedDate == null) {
      return formattedDate;
    }
    const date = DateTime.fromISO(formattedDate).toJSDate();
    const zonedDateTime = DateTimeUtils.fromLocalToZonedDateTime(date);
    return toCalendarDate(zonedDateTime);
  };

  const dateLimits = {
    minValue: typeof minValue === "string" ? parseCalendarDate(minValue) : minValue,
    maxValue: typeof maxValue === "string" ? parseCalendarDate(maxValue) : maxValue,
  };

  if ("formControl" in props && props.formControl) {
    const { formControl, ref, ...innerProps } = props;

    return (
      <Controller
        control={formControl.control}
        name={formControl.name}
        render={({ field, fieldState: { error } }) => (
          <DateRangePickerBase
            {...innerProps}
            {...dateLimits}
            ref={mergeRefs(ref, field.ref)}
            value={parseDateRange(field.value)}
            onChange={(value) => field.onChange(formatDateRange(value))}
            onBlur={field.onBlur}
            isDisabled={field.disabled || props.isDisabled}
            error={props.error ?? error?.message}
          />
        )}
      />
    );
  }

  return (
    <DateRangePickerBase
      {...props}
      {...dateLimits}
      value={parseDateRange(props.value)}
      onChange={(value) => props.onChange?.(formatDateRange(value))}
    />
  );
};
