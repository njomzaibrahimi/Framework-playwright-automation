import {
  CalendarDate,
  CalendarDateTime,
  createCalendar,
  getLocalTimeZone,
  now,
  Time,
  today,
} from "@internationalized/date";
import { mergeRefs } from "@react-aria/utils";
import { useEffect, useRef } from "react";
import { DateValue, useDatePicker, useLocale } from "react-aria";
import { Controller, FieldValues } from "react-hook-form";
import { DatePickerStateOptions, useCalendarState, useDatePickerState } from "react-stately";

import { Calendar } from "@/components/ui/inputs/DateTime/shared/Calendar";
import { DatePickerInput } from "@/components/ui/inputs/DateTime/shared/DatePickerInput";
import { DateTimeDialog } from "@/components/ui/inputs/DateTime/shared/DateTimeDialog";
import { DateTimeDialogFooter } from "@/components/ui/inputs/DateTime/shared/DateTimeDialogFooter";
import { DateTimeUtils } from "@/components/ui/inputs/DateTime/shared/date-time.utils";
import { FormField, FormFieldProps } from "@/components/ui/inputs/FormField/FormField";
import { ControlProps } from "@/components/ui/inputs/shared/form.types";
import { InputVariantProps } from "@/components/ui/inputs/shared/input.cva";
import { UIConfig } from "@/components/ui/uiConfig.context";

// Workaround for bug in React Aria (https://github.com/adobe/react-spectrum/issues/3256#issuecomment-1825942096)
const PLACEHOLDER_VALUE = new CalendarDateTime(2024, 1, 1);

type DateTimePickerBaseProps = FormFieldProps &
  Omit<DatePickerStateOptions<DateValue>, "granularity" | "shouldCloseOnSelect"> & {
    ref?: React.Ref<HTMLDivElement>;
    disableDropdown?: boolean;
    isTimeOptional?: boolean;
    isClearable?: boolean;
  } & InputVariantProps;

const DateTimePickerBase = (props: DateTimePickerBaseProps) => {
  const ui = UIConfig.useConfig();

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
    isTimeOptional,
    hideLabel = ui.input.hideLabel,
    variant = ui.input.variant,
    isClearable = ui.input.isClearable,
    ...rest
  } = props;

  const formFieldProps: FormFieldProps = {
    error,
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

  const dialogState = useDatePickerState({
    ...rest,
    defaultValue: value || rest.defaultValue,
    shouldCloseOnSelect: false,
    granularity: "minute",
    hideTimeZone: true,
  });

  useEffect(() => {
    if (isTimeOptional && !dialogState.timeValue) {
      dialogState.setTimeValue(new Time(0, 0));
    }
  }, [isTimeOptional, dialogState]);

  const state = useDatePickerState({
    ...rest,
    value,
    onChange: (val) => {
      onChange?.(val);
      dialogState.setValue(val);
      calendarState.setFocusedDate((val as CalendarDate) || today(getLocalTimeZone()));
    },
    shouldCloseOnSelect: false,
    granularity: "minute",
    hideTimeZone: true,
  });

  const datePickerRef = useRef<HTMLDivElement>(null);

  const { groupProps, labelProps, fieldProps, buttonProps, dialogProps } = useDatePicker(
    { ...rest, label, granularity: "minute", hideTimeZone: true },
    state,
    datePickerRef,
  );
  const { calendarProps } = useDatePicker({ ...rest, label }, dialogState, datePickerRef);

  const { locale } = useLocale();
  const calendarState = useCalendarState({
    ...calendarProps,
    locale,
    createCalendar,
  });

  const onApply = () => {
    state.setValue(dialogState.value);
    state.toggle();
  };

  const onTodayPress = () => {
    dialogState.setValue(now(getLocalTimeZone()));
    calendarState.setFocusedDate(today(getLocalTimeZone()));
  };

  const onOpenChange = (isOpen: boolean) => {
    state.toggle();
    calendarState.setFocusedDate((state.value as CalendarDate) || today(getLocalTimeZone()));
    if (!isOpen) {
      dialogState.setValue(state.value);
    }
  };

  return (
    <FormField {...formFieldProps} labelProps={labelProps} className="relative inline-flex w-full flex-col text-left">
      <DatePickerInput
        ref={mergeRefs(ref, datePickerRef)}
        groupProps={groupProps}
        fieldProps={{ ...fieldProps, placeholderValue: PLACEHOLDER_VALUE }}
        buttonProps={buttonProps}
        isDisabled={isDisabled}
        isInvalid={!!error}
        disableDropdown={disableDropdown}
        variant={variant}
        isDateTime
        isClearable={isClearable}
      />
      {!disableDropdown && (
        <DateTimeDialog
          footer={
            <DateTimeDialogFooter
              isValid={!dialogState.isInvalid && !!dialogState.value}
              onTodayPress={onTodayPress}
              onApply={onApply}
            />
          }
          label={label}
          triggerRef={datePickerRef}
          dialogProps={dialogProps}
          isOpen={state.isOpen}
          onOpenChange={onOpenChange}
        >
          <Calendar
            state={calendarState}
            calendarProps={calendarProps}
            includesTime
            datePickerState={dialogState}
            onApply={onApply}
          />
        </DateTimeDialog>
      )}
    </FormField>
  );
};

export type DateTimePickerProps = Omit<DateTimePickerBaseProps, "value" | "onChange"> & {
  value?: string | null;
  onChange?: (value: string | null) => void;
};

export type ControlledDateTimePickerProps<TFieldValues extends FieldValues> = ControlProps<
  DateTimePickerProps,
  TFieldValues
>;

export const DateTimePicker = <TFieldValues extends FieldValues>(
  props: ControlledDateTimePickerProps<TFieldValues>,
) => {
  const formatDateValue = (dateValue: DateValue | null): string | null => {
    if (dateValue === null) {
      return null;
    }
    return DateTimeUtils.fromDateValueToISO(dateValue);
  };

  const parseDateValue = (isoString?: string | null): DateValue | null | undefined => {
    if (isoString == null) {
      return isoString;
    }
    return DateTimeUtils.fromISOtoZonedDateTime(isoString);
  };

  if ("formControl" in props && props.formControl) {
    const { formControl, ref, ...innerProps } = props;

    return (
      <Controller
        control={formControl.control}
        name={formControl.name}
        render={({ field, fieldState: { error } }) => (
          <DateTimePickerBase
            {...innerProps}
            ref={mergeRefs(ref, field.ref)}
            value={parseDateValue(field.value)}
            onChange={(value) => field.onChange(formatDateValue(value))}
            onBlur={field.onBlur}
            isDisabled={field.disabled || props.isDisabled}
            error={props.error ?? error?.message}
          />
        )}
      />
    );
  }

  return (
    <DateTimePickerBase
      {...props}
      value={parseDateValue(props.value)}
      onChange={(value) => props.onChange?.(formatDateValue(value))}
    />
  );
};
