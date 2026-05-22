/* eslint-disable react-hooks/exhaustive-deps, @typescript-eslint/no-explicit-any */
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";

import { isEqual } from "@/util/isEqual";

export const useDeepCompareEffect = (callback: React.EffectCallback, dependencies: any[]): void => {
  return useEffect(callback, useDeepCompareDeps(dependencies));
};

export const useDeepCompareLayoutEffect = (callback: React.EffectCallback, dependencies: any[]): void => {
  return useLayoutEffect(callback, useDeepCompareDeps(dependencies));
};

export const useDeepCompareMemo = <T = any>(factory: () => T, dependencies: any[]): T => {
  return useMemo(factory, useDeepCompareDeps(dependencies));
};

const useDeepCompareDeps = (value: any[]): number[] => {
  const ref = useRef<any[]>(undefined);
  const signalRef = useRef<number>(0);

  if (!isEqual(value, ref.current)) {
    ref.current = value;
    signalRef.current += 1;
  }

  return [signalRef.current];
};
