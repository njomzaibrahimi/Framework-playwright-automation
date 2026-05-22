import { getLocalTimeZone, now, toTime } from "@internationalized/date";
import { mergeRefs } from "@react-aria/utils";
import { DateTime } from "luxon";
import { useEffect, useRef, useState } from "react";
import { AriaTimeFieldProps, TimeValue, useLocale, useTimeField } from "react-aria";
import { Controller, FieldValues } from "react-hook-form";
import { useTimeFieldState } from "react-stately";

import { DateTimeDialog } from "@/components/ui/inputs/DateTime/shared/DateTimeDialog";
import { DateTimeDialogFooter } from "@/components/ui/inputs/DateTime/shared/DateTimeDialogFooter";
import { TimePickerForm } from "@/components/ui/inputs/DateTime/shared/TimePickerForm";
import { TimePickerInput } from "@/components/ui/inputs/DateTime/shared/TimePickerInput";
import { DateTimeUtils } from "@/components/ui/inputs/DateTime/shared/date-time.utils";
import { FormField, FormFieldProps } from "@/components/ui/inputs/FormField/FormField";
import { ControlProps } from "@/components/ui/inputs/shared/form.types";
import { InputVariantProps } from "@/components/ui/inputs/shared/input.cva";
import { UIConfig } from "@/components/ui/uiConfig.context";

type TimePickerBaseProps = FormFieldProps &
  InputVariantProps &
  AriaTimeFieldProps<TimeValue> & {
    ref?: React.Ref<HTMLDivElement>;
    disableDropdown?: boolean;
    date?: string | null;
    isClearable?: boolean;
  };

const TimePickerBase = (props: TimePickerBaseProps) => {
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
    variant = ui.input.variant,
    hideLabel = ui.input.hideLabel,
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

  const [isOpen, setIsOpen] = useState(false);
  const skipOnChangeRef = useRef(false);
  const initialDateEmitRef = useRef(true);

  const { locale } = useLocale();

  const dialogState = useTimeFieldState({
    ...rest,
    defaultValue: value || rest.defaultValue,
    locale,
  });
  const state = useTimeFieldState({
    ...rest,
    value,
    onChange: (val) => {
      // First change value is 00:00 due to the below mentioned bug so we should ignore it
      if (!skipOnChangeRef.current) {
        onChange?.(val);
      }
    },
    locale,
  });

  useEffect(() => {
    if (initialDateEmitRef.current) {
      initialDateEmitRef.current = false;
      return;
    }

    if (state.timeValue) {
      onChange?.(state.timeValue);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rest.date]);

  useEffect(() => {
    if (dialogState.timeValue || !state.value) {
      return;
    }
    // Similar logic as onApply
    state.segments.forEach((segment) => {
      if (segment.isEditable && segment.value != null) {
        dialogState.setSegment(segment.type, segment.value);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.value]);

  const timeFieldRef = useRef<HTMLDivElement | null>(null);
  const { labelProps, fieldProps } = useTimeField({ ...rest, label }, state, timeFieldRef);

  const onApply = () => {
    // Due to a bug in react stately, if the timeValue is not set, setting value on state doesn't properly update it (https://github.com/adobe/react-spectrum/issues/4791)
    // To work around this we manually set each segment and skip the first on change event
    if (!state.timeValue) {
      skipOnChangeRef.current = true;
      dialogState.segments.forEach((segment) => {
        if (segment.isEditable && segment.value != null) {
          state.setSegment(segment.type, segment.value);
        }
      });
      skipOnChangeRef.current = false;
    }

    state.setValue(dialogState.value);

    setIsOpen(false);
  };

  const onOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!isOpen) {
      dialogState.setValue(state.value);
    }
  };

  const onOpen = () => {
    dialogState.setValue(state.value);
    setIsOpen(true);
  };

  return (
    <FormField {...formFieldProps} labelProps={labelProps} className="relative inline-flex w-full flex-col text-left">
      <TimePickerInput
        ref={mergeRefs(ref, timeFieldRef)}
        fieldProps={fieldProps}
        state={state}
        onPress={onOpen}
        isDisabled={isDisabled}
        isInvalid={!!error}
        disableDropdown={disableDropdown}
        variant={variant}
        isClearable={isClearable}
      />
      {!disableDropdown && (
        <DateTimeDialog
          footer={<DateTimeDialogFooter onApply={onApply} isValid={!dialogState.isInvalid && !!dialogState.value} />}
          label={label}
          triggerRef={timeFieldRef}
          isOpen={isOpen}
          onOpenChange={onOpenChange}
        >
          <TimePickerForm state={dialogState} />
        </DateTimeDialog>
      )}
    </FormField>
  );
};

export type TimePickerProps = Omit<TimePickerBaseProps, "value" | "onChange"> & {
  value?: string | null;
  onChange?: (value: string | null) => void;
  fullIso?: boolean;
};

export type ControlledTimePickerProps<TFieldValues extends FieldValues> = ControlProps<TimePickerProps, TFieldValues>;

export const TimePicker = <TFieldValues extends FieldValues>(props: ControlledTimePickerProps<TFieldValues>) => {
  const formatTimeValue = (timeValue: TimeValue | null): string | null => {
    if (timeValue === null) {
      return null;
    }
    const parsedDate = props.date ? DateTime.fromISO(props.date).toJSDate() : undefined;
    const dateValue = parsedDate ? DateTimeUtils.fromLocalToZonedDateTime(parsedDate) : now(getLocalTimeZone());
    const dateTimeValue = dateValue.set(timeValue);
    return DateTimeUtils.fromDateValueToISO(dateTimeValue);
  };

  const parseTimeValue = (isoString?: string | null): TimeValue | null | undefined => {
    if (isoString == null) {
      return isoString;
    }
    const zonedDateTime = DateTimeUtils.fromISOtoZonedDateTime(isoString);
    return toTime(zonedDateTime);
  };

  if ("formControl" in props && props.formControl) {
    const { formControl, ref, ...innerProps } = props;

    return (
      <Controller
        control={formControl.control}
        name={formControl.name}
        render={({ field, fieldState: { error } }) => (
          <TimePickerBase
            {...innerProps}
            ref={mergeRefs(ref, field.ref)}
            value={parseTimeValue(field.value)}
            onChange={(value) => field.onChange(formatTimeValue(value))}
            onBlur={field.onBlur}
            isDisabled={field.disabled || props.isDisabled}
            error={props.error ?? error?.message}
          />
        )}
      />
    );
  }

  return (
    <TimePickerBase
      {...props}
      value={parseTimeValue(props.value)}
      onChange={(value) => props.onChange?.(formatTimeValue(value))}
    />
  );
};
