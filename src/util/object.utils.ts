export namespace ObjectUtils {
  export const isNil = (obj: unknown) => {
    return obj == null;
  };

  export const isFunction = (obj: unknown) => {
    return typeof obj === "function";
  };

  export const isObject = (obj: unknown) => {
    return typeof obj === "object" && !!obj;
  };

  export const isString = (obj: unknown): obj is string => {
    return Object.prototype.toString.call(obj) === "[object String]";
  };

  export const isDate = (obj: unknown): obj is Date => {
    return Object.prototype.toString.call(obj) === "[object Date]";
  };

  export const isRegExp = (obj: unknown): obj is RegExp => {
    return Object.prototype.toString.call(obj) === "[object RegExp]";
  };

  export const isEmpty = (obj: unknown) => {
    if (obj == null) {
      return true;
    }
    if (Array.isArray(obj) || isString(obj)) {
      return obj.length === 0;
    }
    return Object.keys(obj).length === 0;
  };

  export const deepConditionalMerge = <T extends object>(
    target: Partial<T>,
    source: Partial<T>,
    condition: (value: unknown, key: string) => boolean,
  ): T => {
    const output = { ...target };

    for (const key in source) {
      if (Object.prototype.hasOwnProperty.call(source, key)) {
        const value = source[key as keyof T];
        if (condition(value, key)) {
          if (typeof value === "object" && !Array.isArray(value)) {
            output[key as keyof T] = deepConditionalMerge(
              output[key as keyof T] as object,
              value as object,
              condition,
            ) as T[keyof T];
          } else {
            output[key as keyof T] = value as T[keyof T];
          }
        }
      }
    }

    return output as T;
  };
}
