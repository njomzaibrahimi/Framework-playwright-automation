import { useCallback, useRef, useState } from "react";

import { ObjectUtils } from "@/util/object.utils";

type StateRefReturn<T> = [T, React.RefObject<T>, (value: React.SetStateAction<T>) => void];

export const useStateAndRef = <T>(initialState: T | (() => T)): StateRefReturn<T> => {
  const [state, setState] = useState<T>(initialState);
  const ref = useRef<T>(state);

  const updateValue = useCallback(
    (value: React.SetStateAction<T>) => {
      ref.current = ObjectUtils.isFunction(value) ? value(ref.current) : value;
      setState(ref.current);
    },
    [setState],
  );

  return [state, ref, updateValue];
};
