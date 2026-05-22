import { createContext, use } from "react";

import { CheckboxProps } from "@/components/ui/inputs/Checkbox/Checkbox";
import { NumberInputProps } from "@/components/ui/inputs/Input/NumberInput/NumberInput";
import { TextInputProps } from "@/components/ui/inputs/Input/TextInput/TextInput";
import { RadioGroupProps } from "@/components/ui/inputs/RadioGroup/RadioGroup";
import { SelectBaseProps } from "@/components/ui/inputs/Selection/shared/SelectBase";
import { SliderProps } from "@/components/ui/inputs/Slider/Slider";
import { ToggleProps } from "@/components/ui/inputs/Toggle/Toggle";
import { useDeepCompareMemo } from "@/hooks/useDeepCompare";
import { ObjectUtils } from "@/util/object.utils";

export namespace UIConfig {
  type DeepRequired<T> = {
    [P in keyof T]-?: T[P] extends object ? DeepRequired<T[P]> : Exclude<T[P], null | undefined>;
  };

  export interface Options {
    input: Pick<TextInputProps, "variant" | "isClearable" | "hideLabel">;
    numberInput: Pick<NumberInputProps, "formatOptions">;
    radioGroup: Pick<RadioGroupProps, "variant" | "hideLabel">;
    checkbox: Pick<CheckboxProps, "variant">;
    select: Pick<SelectBaseProps, "selectionMode" | "isSearchable">;
    toggle: Pick<ToggleProps, "variant">;
    slider: Pick<SliderProps, "minValue" | "maxValue">;
  }

  const DEFAULT_CONFIG: DeepRequired<Options> = {
    input: {
      variant: "outlined",
      isClearable: false,
      hideLabel: false,
    },
    numberInput: {
      formatOptions: {
        minimumFractionDigits: 0,
        maximumFractionDigits: 3,
      },
    },
    radioGroup: {
      variant: "default",
      hideLabel: false,
    },
    checkbox: {
      variant: "default",
    },
    select: {
      selectionMode: "single",
      isSearchable: false,
    },
    toggle: {
      variant: "default",
    },
    slider: {
      minValue: 0,
      maxValue: 100,
    },
  };

  const Context = createContext<DeepRequired<Options>>(DEFAULT_CONFIG);

  interface ProviderProps {
    config?: Partial<Options>;
  }

  export const Provider = ({ config = {}, children }: React.PropsWithChildren<ProviderProps>) => {
    const parentConfig = use(Context) || DEFAULT_CONFIG;

    const value = useDeepCompareMemo(() => {
      return ObjectUtils.deepConditionalMerge(
        parentConfig,
        config,
        (val) => val !== null && val !== undefined,
      ) as DeepRequired<Options>;
    }, [config, parentConfig]);

    return <Context.Provider value={value}>{children}</Context.Provider>;
  };

  export const useConfig = () => {
    const context = use(Context);
    if (!context) {
      throw new Error("UIConfig.useConfig must be used within a UIConfig.Provider");
    }
    return context;
  };
}
