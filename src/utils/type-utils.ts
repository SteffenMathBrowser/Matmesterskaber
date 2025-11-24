export const hasValue = <T>(input: T | null | undefined): input is T => input !== undefined && input !== null;

export const hasValueAndNotEmpty = <T>(value: T | undefined | null): value is T =>
  hasValue(value) &&
  (typeof value === "string" ? value !== "" : true) &&
  (Array.isArray(value) ? value.length > 0 : true);

export type Nullable<T> = { [Property in keyof T]: T[Property] | null };

export type OmitSafe<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;

export const isTypedObject = <T extends object>(obj: T): obj is { [K in keyof T]: NonNullable<T[K]> } => {
  return Object.values(obj).every((value) => value !== undefined && value !== null);
};
