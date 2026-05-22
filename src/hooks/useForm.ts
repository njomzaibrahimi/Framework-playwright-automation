/* eslint-disable @typescript-eslint/no-explicit-any, no-restricted-imports */
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import {
  BrowserNativeObject,
  DefaultValues,
  ExtractObjects,
  FieldValues,
  NestedValue,
  useForm as useReactHookForm,
  UseFormProps as UseReactHookFormProps,
} from "react-hook-form";
import { z } from "zod";

import { useZodErrorMap } from "@/hooks/useZodErrorMap";

type DeepNullablePartial<T> = T extends BrowserNativeObject | NestedValue
  ? T
  : { [K in keyof T]?: ExtractObjects<T[K]> extends never ? T[K] | null : DeepNullablePartial<T[K]> };

type AsyncDefaultValues<TFieldValues> = (payload?: unknown) => Promise<TFieldValues>;

type NullableDefaultValues<TFieldValues> =
  TFieldValues extends AsyncDefaultValues<TFieldValues>
    ? DeepNullablePartial<Awaited<TFieldValues>>
    : DeepNullablePartial<TFieldValues>;

export type UseFormResolverProps<TFieldValues extends FieldValues, TTransformedValues = TFieldValues> =
  | { zodSchema: z.ZodSchema<TTransformedValues, any, TFieldValues>; resolver?: never }
  | { zodSchema?: never };

export type UseFormProps<TFieldValues extends FieldValues, TContext, TTransformedValues = TFieldValues> = Omit<
  UseReactHookFormProps<TFieldValues, TContext, TTransformedValues>,
  "defaultValues"
> & { defaultValues?: NullableDefaultValues<TFieldValues> | AsyncDefaultValues<TFieldValues> };

export function useForm<
  TFieldValues extends FieldValues = FieldValues,
  TContext = any,
  TTransformedValues = TFieldValues,
>({
  resolver,
  zodSchema,
  defaultValues,
  ...props
}: UseFormProps<TFieldValues, TContext, TTransformedValues> & UseFormResolverProps<TFieldValues, TTransformedValues>) {
  const zodErrorMap = useZodErrorMap();

  const formResolver = useMemo(
    () => resolver ?? (zodSchema ? zodResolver(zodSchema, { errorMap: zodErrorMap }) : undefined),
    [resolver, zodSchema, zodErrorMap],
  );

  return useReactHookForm<TFieldValues, TContext, TTransformedValues>({
    ...props,
    resolver: formResolver,
    defaultValues: defaultValues as DefaultValues<TFieldValues> | AsyncDefaultValues<TFieldValues>,
  });
}
