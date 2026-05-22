import { Time } from "@internationalized/date";
import { DatePickerState, DateSegment, TimeFieldState, useTimeFieldState } from "@react-stately/datepicker";
import clsx from "clsx";
import { useEffect, useRef } from "react";
import { useDateSegment, useLocale, useTimeField } from "react-aria";

import { ChevronDownIcon } from "@/assets/icons/general/ChevronDown";
import { ChevronUpIcon } from "@/assets/icons/general/ChevronUp";
import { InlineIconButton } from "@/components/ui/buttons/InlineIconButton/InlineIconButton";
import { getPlaceholder } from "@/components/ui/inputs/DateTime/shared/DateSegmentItem";
import { Typography } from "@/components/ui/text/Typography/Typography";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { useLongPressRepeat } from "@/hooks/useLongPressRepeat";

const INCREMENT_STEP_SIZE = 5;

type TimePickerFormProps =
  | { state: TimeFieldState; datePickerState?: never }
  | { state?: never; datePickerState: DatePickerState };

export const TimePickerForm = ({ state, datePickerState }: TimePickerFormProps) => {
  const isDesktop = useBreakpoint("t");
  const { locale } = useLocale();
  const fieldState = useTimeFieldState({
    locale,
    defaultValue: datePickerState?.timeValue,
    onChange: (value) => {
      datePickerState?.setTimeValue(value ?? new Time(0, 0));
    },
    hideTimeZone: true,
  });
  const ref = useRef<HTMLDivElement | null>(null);
  const innerState = state ?? fieldState;
  const { fieldProps } = useTimeField({ "aria-label": "Time Picker" }, innerState, ref);

  const getAutoFocus = (index: number) => {
    if (!isDesktop) {
      return false;
    }
    return index === innerState.segments.findIndex(({ type }) => ["hour", "minute", "dayPeriod"].includes(type));
  };

  return (
    <div className="w-full p-8">
      <div className="flex items-center justify-center gap-4">
        {innerState.segments.map((segment, i) => (
          // eslint-disable-next-line react/no-array-index-key
          <TimeSegmentButton key={i} segment={segment} state={innerState} type="increment" />
        ))}
      </div>
      <div ref={ref} {...fieldProps} className="flex items-center justify-center gap-4 py-2">
        {innerState.segments.map((segment, i) => (
          <TimeSegmentInput
            key={i} // eslint-disable-line react/no-array-index-key
            segment={segment}
            state={innerState}
            autoFocus={getAutoFocus(i)}
          />
        ))}
      </div>
      <div className="flex items-center justify-center gap-4">
        {innerState.segments.map((segment, i) => (
          // eslint-disable-next-line react/no-array-index-key
          <TimeSegmentButton key={i} segment={segment} state={innerState} type="decrement" />
        ))}
      </div>
    </div>
  );
};

interface TimeSegmentProps {
  segment: DateSegment;
  state: TimeFieldState;
}

const TimeSegmentInput = ({ segment, state, autoFocus }: TimeSegmentProps & { autoFocus?: boolean }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { segmentProps } = useDateSegment(segment, state, ref);
  const isDesktop = useBreakpoint("t");

  useEffect(() => {
    if (autoFocus) {
      ref.current?.focus();
    }
  }, [autoFocus]);

  if (!["literal", "hour", "minute", "dayPeriod"].includes(segment.type)) {
    return null;
  }

  if (segment.type === "literal") {
    if (!showSegmentText(segment.text)) {
      return null;
    }

    return (
      <div className="flex flex-col text-center" ref={ref}>
        <Typography as="span" variant="prominent-1" size="label-2" className="text-text-default-secondary">
          {segment.text}
        </Typography>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <div
        ref={ref}
        {...(isDesktop && segmentProps)}
        className={clsx(
          "w-11 rounded-input-rounding bg-elevation-surface-2 py-height-s text-center",
          "font-labels-default text-text-default-tertiary",
          "border border-solid border-transparent",
          "hover:border-interactive-primary-hover",
          "focus-within:border-interactive-primary-idle focus-within:outline-none",
        )}
      >
        {getPlaceholder(segment) ?? segment.text}
      </div>
    </div>
  );
};

const TimeSegmentButton = ({ segment, state, type }: TimeSegmentProps & { type: "increment" | "decrement" }) => {
  const stateRef = useRef(state);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const onPress = (isLongPress?: boolean) => {
    if (isLongPress && segment.type === "minute") {
      const currentValue = stateRef.current.segments.find((item) => item.type === "minute")?.value ?? 0;

      const diff = type === "increment" ? INCREMENT_STEP_SIZE : -INCREMENT_STEP_SIZE;
      const newValue = Math.round((currentValue + diff) / INCREMENT_STEP_SIZE) * INCREMENT_STEP_SIZE;
      const normalizedValue = ((newValue % 60) + 60) % 60;

      stateRef.current.setSegment(segment.type, normalizedValue);
    } else {
      stateRef.current[type](segment.type);
    }
  };

  const { onPressStart, onPressEnd } = useLongPressRepeat({
    onPress,
    enabled: segment.type !== "dayPeriod",
    timeout: 300,
    interval: 300,
  });

  if (!["literal", "hour", "minute", "dayPeriod"].includes(segment.type)) {
    return null;
  }

  if (segment.type === "literal") {
    if (!showSegmentText(segment.text)) {
      return null;
    }

    return (
      <div className="flex shrink-0">
        <Typography
          as="span"
          variant="prominent-1"
          size="label-2"
          className="invisible text-text-default-secondary"
          aria-hidden
        >
          {segment.text}
        </Typography>
      </div>
    );
  }

  const Icon = type === "increment" ? ChevronUpIcon : ChevronDownIcon;

  return (
    <div className="flex w-11 select-none items-center justify-center" onContextMenu={(e) => e.preventDefault()}>
      <InlineIconButton label="" onPressStart={onPressStart} onPressEnd={onPressEnd} icon={Icon} />
    </div>
  );
};

const showSegmentText = (text: string) => !/[\u2066\u2069]/.test(text);
