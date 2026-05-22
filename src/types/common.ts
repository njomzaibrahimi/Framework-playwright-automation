/* eslint-disable @typescript-eslint/no-explicit-any */

export type Function = (...args: any) => any;

export type IfAny<T, Y, N> = 0 extends 1 & T ? Y : N;

export type IsAny<T> = IfAny<T, true, never>;

export type IsUnknown<T, Y, N = T> = IsAny<T> extends never ? (unknown extends T ? Y : N) : N;

export type OmitDiscriminatedUnion<T, K> = {
  [P in keyof T as Exclude<P, K & keyof any>]: T[P];
};
