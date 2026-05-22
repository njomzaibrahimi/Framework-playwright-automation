import { mergeRefs } from "@react-aria/utils";
import clsx from "clsx";
import {
  Slider as AriaSlider,
  SliderProps as AriaSliderProps,
  SliderThumb as AriaSliderThumb,
  SliderTrack as AriaSliderTrack,
} from "react-aria-components";
import { Controller, FieldValues } from "react-hook-form";
import { SliderState as AriaSLiderState } from "react-stately";

import { FormField, FormFieldProps } from "@/components/ui/inputs/FormField/FormField";
import { ControlProps } from "@/components/ui/inputs/shared/form.types";
import { uiOutlineClass } from "@/components/ui/outline.clsx";
import { Typography } from "@/components/ui/text/Typography/Typography";
import { UIConfig } from "@/components/ui/uiConfig.context";

type SliderValue<IsRange extends boolean = false> = IsRange extends false ? number : number[];

type SliderBaseProps<IsRange extends boolean = false> = FormFieldProps &
  Omit<AriaSliderProps, "value" | "defaultValue" | "onChange"> & {
    ref?: React.Ref<HTMLDivElement>;
    unit?: string;
    isRange?: IsRange;
    defaultValue?: SliderValue<IsRange>;
    value?: SliderValue<IsRange>;
    onChange?: (value: SliderValue<IsRange>) => void;
  };

const SliderBase = <IsRange extends boolean = false>(props: SliderBaseProps<IsRange>) => {
  const ui = UIConfig.useConfig();

  const {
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
    className,
    unit,
    hideLabel = ui.input.hideLabel,
    minValue = ui.slider.minValue,
    maxValue = ui.slider.maxValue,
    ...rest
  } = props;

  const formFieldProps: FormFieldProps = {
    error,
    label,
    tooltipText,
    helperText,
    isRequired,
    rightContent,
    hideFormFieldElements,
    hideLabel,
    isDisabled,
    headerClassName,
    errorClassName,
  };

  const defaultValue =
    props.defaultValue ?? ((props.isRange ? [minValue, minValue] : minValue) as SliderValue<IsRange>);

  const getTrackFillStyle = (state: AriaSLiderState): React.CSSProperties => {
    const p0 = state.getThumbPercent(0);
    const p1 = state.getThumbPercent(1);

    return {
      left: props.isRange ? `${p0 * 100}%` : 0,
      width: props.isRange ? `${(p1 - p0) * 100}%` : `${p0 * 100}%`,
    };
  };

  return (
    <AriaSlider<SliderValue<IsRange>>
      {...rest}
      defaultValue={defaultValue}
      minValue={minValue}
      maxValue={maxValue}
      isDisabled={isDisabled}
    >
      <FormField {...formFieldProps}>
        <div className="flex items-center justify-between">
          <Typography className="px-2 py-height-s text-text-default-tertiary" size="label-2">
            {minValue}
            {unit}
          </Typography>

          <AriaSliderTrack className="relative mx-2 h-6 w-full">
            {({ state }) => (
              <>
                <div className="absolute top-1/2 h-1 w-full -translate-y-1/2 overflow-hidden rounded-full bg-elevation-outline-1">
                  <div
                    className={clsx(
                      "absolute top-0 h-1 rounded-full",
                      props.isDisabled ? "bg-interactive-primary-disabled" : "bg-interactive-primary-idle",
                    )}
                    style={getTrackFillStyle(state)}
                  />
                </div>

                {state.values.map((_, i) => (
                  <AriaSliderThumb
                    key={i} // eslint-disable-line react/no-array-index-key
                    index={i}
                    className={clsx(
                      "absolute top-1/2 size-4 cursor-pointer rounded-full bg-interactive-primary-idle disabled:cursor-default",
                      "hover:bg-interactive-primary-hover focus-visible:outline-interactive-primary-focus dragging:bg-interactive-primary-pressed disabled:bg-interactive-primary-disabled",
                      uiOutlineClass,
                    )}
                    isDisabled={isDisabled}
                  />
                ))}
              </>
            )}
          </AriaSliderTrack>

          <Typography className="px-2 py-height-s text-text-default-tertiary" size="label-2">
            {maxValue}
            {unit}
          </Typography>
        </div>
      </FormField>
    </AriaSlider>
  );
};

export type SliderProps<IsRange extends boolean = false> = SliderBaseProps<IsRange>;

export type ControlledSliderProps<TFieldValues extends FieldValues, IsRange extends boolean = false> = ControlProps<
  SliderProps<IsRange>,
  TFieldValues
>;

export const Slider = <TFieldValues extends FieldValues, IsRange extends boolean = false>(
  props: ControlledSliderProps<TFieldValues, IsRange>,
) => {
  if ("formControl" in props && props.formControl) {
    const { formControl, ref, ...innerProps } = props;

    return (
      <Controller
        control={formControl.control}
        name={formControl.name}
        render={({ field, fieldState: { error } }) => (
          <SliderBase
            {...innerProps}
            ref={mergeRefs(ref, field.ref)}
            value={field.value}
            onChange={field.onChange}
            isDisabled={field.disabled || props.isDisabled}
            error={props.error ?? error?.message}
          />
        )}
      />
    );
  }

  return <SliderBase {...props} />;
};
