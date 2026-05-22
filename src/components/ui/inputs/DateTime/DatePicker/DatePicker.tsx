import { CalendarDate, createCalendar, getLocalTimeZone, toCalendarDate, today } from "@internationalized/date";
import { mergeRefs } from "@react-aria/utils";
import clsx from "clsx";
import { DateTime } from "luxon";
import { useRef } from "react";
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
const PLACEHOLDER_VALUE = new CalendarDate(2024, 1, 1);

type DatePickerBaseProps = FormFieldProps &
  Omit<DatePickerStateOptions<CalendarDate>, "granularity" | "shouldCloseOnSelect"> & {
    ref?: React.Ref<HTMLDivElement>;
    disableDropdown?: boolean;
    isClearable?: boolean;
    className?: string;
  } & InputVariantProps;

const DatePickerBase = (props: DatePickerBaseProps) => {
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
    className,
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
  });
  const state = useDatePickerState({
    ...rest,
    value,
    onChange: (val) => {
      if (val && ((rest.minValue && val < rest?.minValue) || (rest?.maxValue && val > rest?.maxValue))) {
        state.setValue(state.value);
        return;
      }
      onChange?.(val);
      dialogState.setValue(val);
      calendarState.setFocusedDate(val || today(getLocalTimeZone()));
    },
    shouldCloseOnSelect: false,
  });

  const datePickerRef = useRef<HTMLDivElement>(null);

  const { groupProps, labelProps, fieldProps, buttonProps, dialogProps } = useDatePicker(
    { ...rest, label },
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
    dialogState.setValue(today(getLocalTimeZone()));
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
    <FormField
      {...formFieldProps}
      labelProps={labelProps}
      className={clsx("relative inline-flex w-full flex-col text-left", className)}
    >
      <DatePickerInput
        ref={mergeRefs(ref, datePickerRef)}
        groupProps={groupProps}
        fieldProps={{ ...fieldProps, placeholderValue: PLACEHOLDER_VALUE }}
        buttonProps={buttonProps}
        isDisabled={isDisabled}
        isInvalid={!!error}
        disableDropdown={disableDropdown}
        variant={variant}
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
          <Calendar state={calendarState} calendarProps={calendarProps} onApply={onApply} />
        </DateTimeDialog>
      )}
    </FormField>
  );
};

export type DatePickerProps = Omit<DatePickerBaseProps, "value" | "onChange" | "minValue" | "maxValue"> & {
  value?: string | null;
  onChange?: (value: string | null) => void;
  fullIso?: boolean;
  minValue?: DateValue | string;
  maxValue?: DateValue | string;
};

export type ControlledDatePickerProps<TFieldValues extends FieldValues> = ControlProps<DatePickerProps, TFieldValues>;

export const DatePicker = <TFieldValues extends FieldValues>({
  fullIso = true,
  minValue,
  maxValue,
  ...props
}: ControlledDatePickerProps<TFieldValues>) => {
  const formatCalendarDate = (calendarDate: CalendarDate | null): string | null => {
    if (calendarDate === null) {
      return null;
    }
    const date = DateTimeUtils.fromDateValueToLocal(calendarDate);
    return fullIso ? date.toISOString() : DateTime.fromJSDate(date).toISODate();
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
          <DatePickerBase
            {...innerProps}
            {...dateLimits}
            ref={mergeRefs(ref, field.ref)}
            value={parseCalendarDate(field.value)}
            onChange={(value) => field.onChange(formatCalendarDate(value))}
            onBlur={field.onBlur}
            isDisabled={field.disabled || props.isDisabled}
            error={props.error ?? error?.message}
          />
        )}
      />
    );
  }

  return (
    <DatePickerBase
      {...props}
      {...dateLimits}
      value={parseCalendarDate(props.value)}
      onChange={(value) => props.onChange?.(formatCalendarDate(value))}
    />
  );
};
