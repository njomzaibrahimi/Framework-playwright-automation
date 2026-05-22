/* eslint-disable @typescript-eslint/no-explicit-any */
import { DependencyList, useEffect, useRef } from "react";
import { DefaultValues, FieldValues, KeepStateOptions } from "react-hook-form";

import { AppConfig } from "@/config/app.config";
import { useAutosave, UseAutosaveProps } from "@/hooks/useAutosave";
import { useForm, UseFormProps, UseFormResolverProps } from "@/hooks/useForm";
import { ObjectUtils } from "@/util/object.utils";

const getResetTimeoutErrorMessage = (resetTimeout: number) => `Form Reset Timeout (${resetTimeout}ms) - Action Required
Problem: Form values weren't reset after submission.
            
Likely causes:
• Missing variables in reset dependency array
• Reset dependencies not updating after form save
• Async operations blocking timely reset

Solutions:
1. Ensure reset dependencies include all relevant state variables
2. Confirm your submission handler updates state properly (check query invalidation)
3. For slower operations, consider increasing the timeout threshold`;

export type UseFormAutosaveProps<
  TFieldValues extends FieldValues = FieldValues,
  TContext = any,
  TTransformedValues = TFieldValues,
  TResponse = unknown,
> = Omit<UseFormProps<TFieldValues, TContext, TTransformedValues>, "defaultValues"> &
  UseFormResolverProps<TFieldValues, TTransformedValues> & {
    autosaveDelay?: UseAutosaveProps<TFieldValues, TContext, TTransformedValues, TResponse>["delay"];
    enableAutosave?: UseAutosaveProps<TFieldValues, TContext, TTransformedValues, TResponse>["enabled"];
    onAutosave: UseAutosaveProps<TFieldValues, TContext, TTransformedValues, TResponse>["onSave"];
    getResetValues: () => UseFormProps<TFieldValues, TContext, TTransformedValues>["defaultValues"];
    resetDeps: DependencyList;
    resetTimeout?: number;
  };

export function useFormAutosave<
  TFieldValues extends FieldValues = FieldValues,
  TContext = any,
  TTransformedValues extends TFieldValues = TFieldValues,
  TResponse = any,
>({
  autosaveDelay,
  enableAutosave,
  onAutosave,
  getResetValues,
  resetDeps,
  resetTimeout = 5000,
  ...props
}: UseFormAutosaveProps<TFieldValues, TContext, TTransformedValues, TResponse>) {
  const form = useForm<TFieldValues, TContext, TTransformedValues>({ ...props, defaultValues: getResetValues() });

  const shouldResetFormValuesRef = useRef(false);
  const resetFormValuesTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

  useEffect(() => {
    const resetValues = getResetValues() as DefaultValues<TFieldValues> | undefined;
    if (resetValues === undefined) {
      return;
    }

    const resetFormValues = async () => {
      const keepStateOptions: KeepStateOptions | undefined = shouldResetFormValuesRef.current
        ? { keepDirtyValues: true }
        : undefined;
      shouldResetFormValuesRef.current = false;

      let values = resetValues;
      if (ObjectUtils.isFunction(resetValues)) {
        values = await (resetValues as () => Promise<DefaultValues<TFieldValues>>)();
      }
      form.reset(values, keepStateOptions);
    };

    resetFormValues();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...resetDeps]);

  const onSaveSuccess = () => {
    shouldResetFormValuesRef.current = true;

    if (resetFormValuesTimeoutRef.current) {
      clearTimeout(resetFormValuesTimeoutRef.current);
    }

    resetFormValuesTimeoutRef.current = setTimeout(() => {
      if (shouldResetFormValuesRef.current && !AppConfig.isProduction) {
        throw new Error(getResetTimeoutErrorMessage(resetTimeout));
      }
    }, resetTimeout);
  };

  useAutosave<TFieldValues, TContext, TTransformedValues, TResponse>({
    form,
    delay: autosaveDelay,
    enabled: enableAutosave,
    onSave: onAutosave,
    onSaveSuccess,
  });

  return form;
}
