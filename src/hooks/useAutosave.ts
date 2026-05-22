/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access */
import { useEffect, useRef } from "react";
import { DefaultValues, FieldValues, UseFormReturn, useFormState, useWatch } from "react-hook-form";

import { isEqual } from "@/util/isEqual";
import { ObjectUtils } from "@/util/object.utils";

export interface UseAutosaveProps<
  TFieldValues extends FieldValues = FieldValues,
  TContext = any,
  TTransformedValues = TFieldValues,
  TResponse = unknown,
> {
  form: UseFormReturn<TFieldValues, TContext, TTransformedValues>;
  delay?: number;
  enabled?: boolean;
  onSave: (data: Partial<TTransformedValues>) => Promise<TResponse>;
  onSaveSuccess?: () => void;
}

function isNilOrEqual(left: any, right: any) {
  if (ObjectUtils.isNil(left) && ObjectUtils.isNil(right)) {
    return true;
  }
  return isEqual(left, right);
}

function diffLeftOnly(left: any, right: any, shallowKeys?: any): any {
  if (!ObjectUtils.isObject(left) || ObjectUtils.isDate(left) || ObjectUtils.isRegExp(left)) {
    return !isNilOrEqual(left, right) ? left : undefined;
  }
  if (Array.isArray(left)) {
    return !isNilOrEqual(left, right) ? left : undefined;
  }
  const result = Object.entries(left).reduce<Record<string, any>>((acc, [key, value]) => {
    const shallowSubtree = shallowKeys?.[key];
    if (shallowSubtree === true) {
      if (!isNilOrEqual(value, right?.[key])) {
        acc[key] = value;
      }
      return acc;
    }
    const diff = diffLeftOnly(value, right?.[key], shallowSubtree);
    if (diff !== undefined && (!ObjectUtils.isObject(diff) || !ObjectUtils.isEmpty(diff))) {
      acc[key] = diff;
    }
    return acc;
  }, {});
  return ObjectUtils.isEmpty(result) ? undefined : result;
}

export function useAutosave<
  TFieldValues extends FieldValues = FieldValues,
  TContext = any,
  TTransformedValues extends TFieldValues = TFieldValues,
  TResponse = unknown,
>({
  form,
  delay = 500,
  enabled = true,
  onSave,
  onSaveSuccess,
}: UseAutosaveProps<TFieldValues, TContext, TTransformedValues, TResponse>) {
  const timeoutRef = useRef<NodeJS.Timeout>(undefined);
  const { control, reset, handleSubmit } = form;
  const { dirtyFields, defaultValues } = useFormState({ control });
  const formData = useWatch({ control });

  useEffect(() => {
    if (!enabled || Object.keys(dirtyFields).length === 0) {
      return undefined;
    }

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      handleSubmit(async (data: TTransformedValues) => {
        const dirtyData = Object.entries(dirtyFields)
          .filter(([, value]) => value)
          .reduce((acc, [key]) => ({ ...acc, [key]: data[key] }), {});
        const changedData = (diffLeftOnly(dirtyData, defaultValues, dirtyFields) ?? {}) as Partial<TTransformedValues>;
        if (Object.keys(changedData).length === 0) {
          return undefined;
        }

        try {
          reset(undefined, { keepValues: true });
          await onSave(changedData);
          onSaveSuccess?.();
        } catch {
          reset(defaultValues as DefaultValues<TFieldValues>);
          return undefined;
        }
        return undefined;
      })();
      return undefined;
    }, delay);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultValues, dirtyFields, formData, delay, onSave, handleSubmit, enabled, reset]);
}
