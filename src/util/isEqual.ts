/* eslint-disable default-case, no-self-compare, no-param-reassign, @typescript-eslint/no-explicit-any */
import { ObjectUtils } from "@/util/object.utils";

export const isEqual = (a: any, b: any) => {
  return eq(a, b);
};

// Lodash internal recursive comparison function for `isEqual`.
const eq = (a: any, b: any, aStack?: any[], bStack?: any[]) => {
  // Identical objects are equal. `0 === -0`, but they aren't identical.
  // See the [Harmony `egal` proposal](http://wiki.ecmascript.org/doku.php?id=harmony:egal).
  if (a === b) {
    return a !== 0 || 1 / a === 1 / b;
  }

  // A strict comparison is necessary because `null == undefined`.
  if (a == null || b == null) {
    return a === b;
  }

  // `NaN`s are equivalent, but non-reflexive.
  if (a !== a) {
    return b !== b;
  }

  // Exhaust primitive checks
  const type = typeof a;
  if (type !== "function" && type !== "object" && typeof b !== "object") {
    return false;
  }

  return deepEq(a, b, aStack, bStack);
};

// Lodash internal recursive comparison function for `isEqual`.
const deepEq = (a: any, b: any, aStack?: any[], bStack?: any[]) => {
  // Compare `[[Class]]` names.
  const className = toString.call(a);
  if (className !== toString.call(b)) {
    return false;
  }

  switch (className) {
    // Strings, numbers, regular expressions, dates, and booleans are compared by value.
    // RegExps are coerced to strings for comparison (Note: '' + /a/i === '/a/i')
    case "[object RegExp]":
    case "[object String]":
      // Primitives and their corresponding object wrappers are equivalent; thus, `"5"` is
      // equivalent to `new String("5")`.
      return `${a}` === `${b}`;
    case "[object Number]":
      // `NaN`s are equivalent, but non-reflexive.
      // Object(NaN) is equivalent to NaN.
      if (+a !== +a) {
        return +b !== +b;
      }
      // An `egal` comparison is performed for other numeric values.
      return +a === 0 ? 1 / +a === 1 / b : +a === +b;
    case "[object Date]":
    case "[object Boolean]":
      // Coerce dates and booleans to numeric primitive values. Dates are compared by their
      // millisecond representations. Note that invalid dates with millisecond representations
      // of `NaN` are not equivalent.
      return +a === +b;
    case "[object Symbol]":
      return Symbol.prototype.valueOf.call(a) === Symbol.prototype.valueOf.call(b);
  }

  const areArrays = className === "[object Array]";
  if (!areArrays) {
    if (typeof a !== "object" || typeof b !== "object") {
      return false;
    }

    // Objects with different constructors are not equivalent, but `Object`s or `Array`s
    // from different frames are.
    const aCtor = (a as object).constructor;
    const bCtor = (b as object).constructor;
    if (
      aCtor !== bCtor &&
      !(
        ObjectUtils.isFunction(aCtor) &&
        aCtor instanceof aCtor &&
        ObjectUtils.isFunction(bCtor) &&
        bCtor instanceof bCtor
      ) &&
      "constructor" in a &&
      "constructor" in b
    ) {
      return false;
    }
  }
  // Assume equality for cyclic structures. The algorithm for detecting cyclic
  // structures is adapted from ES 5.1 section 15.12.3, abstract operation `JO`.

  // Initializing stack of traversed objects.
  // It's done here since we only need them for objects and arrays comparison.
  aStack = aStack || [];
  bStack = bStack || [];
  let { length } = aStack;
  while (length--) {
    // Linear search. Performance is inversely proportional to the number of
    // unique nested structures.
    if (aStack[length] === a) {
      return bStack[length] === b;
    }
  }

  // Add the first object to the stack of traversed objects.
  aStack.push(a);
  bStack.push(b);

  // Recursively compare objects and arrays.
  if (areArrays) {
    // Compare array lengths to determine if a deep comparison is necessary.
    length = (a as any[]).length;
    if (length !== (b as any[]).length) {
      return false;
    }
    // Deep compare the contents, ignoring non-numeric properties.
    while (length--) {
      if (!eq((a as any[])[length], (b as any[])[length], aStack, bStack)) {
        return false;
      }
    }
  } else {
    // Deep compare objects.
    const keys = Object.keys(a as object);
    let key;
    length = keys.length;
    // Ensure that both objects contain the same number of properties before comparing deep equality.
    if (Object.keys(b as object).length !== length) {
      return false;
    }
    while (length--) {
      // Deep compare each member
      key = keys[length];
      if (
        !(
          Object.prototype.hasOwnProperty.call(b, key) &&
          eq((a as Record<string, any>)[key], (b as Record<string, any>)[key], aStack, bStack)
        )
      ) {
        return false;
      }
    }
  }

  // Remove the first object from the stack of traversed objects.
  aStack.pop();
  bStack.pop();
  return true;
};
