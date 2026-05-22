import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { z, ZodIssueCode, ZodParsedType } from "zod";

export function useZodErrorMap() {
  const { t } = useTranslation();

  const errorMap = useMemo(
    () =>
      ((issue) => {
        let message: string;
        switch (issue.code) {
          case ZodIssueCode.invalid_type:
            if (issue.received === ZodParsedType.undefined || issue.received === ZodParsedType.null) {
              message = t("zodErrors.required");
            } else {
              message = t("zodErrors.invalid");
            }
            break;
          case ZodIssueCode.invalid_date:
            message = t("zodErrors.date.invalid");
            break;
          case ZodIssueCode.invalid_string:
            if (typeof issue.validation === "object") {
              if ("includes" in issue.validation) {
                message = t("zodErrors.string.includes", { text: issue.validation.includes });
              } else if ("startsWith" in issue.validation) {
                message = t("zodErrors.string.startsWith", { text: issue.validation.startsWith });
              } else if ("endsWith" in issue.validation) {
                message = t("zodErrors.string.endsWith", { text: issue.validation.endsWith });
              } else {
                message = t("zodErrors.invalid");
              }
            } else if (issue.validation !== "regex") {
              message = t("zodErrors.string.constraint", { text: issue.validation });
            } else {
              message = t("zodErrors.invalid");
            }
            break;
          case ZodIssueCode.too_small:
            if (issue.type === "array") {
              if (issue.exact) {
                message = t("zodErrors.array.contains", { count: Number(issue.minimum) });
              } else if (issue.inclusive) {
                message = t("zodErrors.array.containsAtLeast", { count: Number(issue.minimum) });
              } else {
                message = t("zodErrors.array.containsMoreThan", { count: Number(issue.minimum) });
              }
            } else if (issue.type === "string") {
              if (issue.exact) {
                message = t("zodErrors.string.contains", { count: Number(issue.minimum) });
              } else if (issue.inclusive) {
                message = t("zodErrors.string.containsAtLeast", { count: Number(issue.minimum) });
              } else {
                message = t("zodErrors.string.containsOver", { count: Number(issue.minimum) });
              }
            } else if (issue.type === "number") {
              if (issue.exact) {
                message = t("zodErrors.number.exact", { number: issue.minimum });
              } else if (issue.inclusive) {
                message = t("zodErrors.number.greaterThanOrEqual", { number: issue.minimum });
              } else {
                message = t("zodErrors.number.greaterThan", { number: issue.minimum });
              }
            } else if (issue.type === "date") {
              if (issue.exact) {
                message = t("zodErrors.date.exact", { date: new Date(Number(issue.minimum)) });
              } else if (issue.inclusive) {
                message = t("zodErrors.date.greaterThanOrEqual", { date: new Date(Number(issue.minimum)) });
              } else {
                message = t("zodErrors.date.greaterThan", { date: new Date(Number(issue.minimum)) });
              }
            } else {
              message = t("zodErrors.invalid");
            }
            break;
          case ZodIssueCode.too_big:
            if (issue.type === "array") {
              if (issue.exact) {
                message = t("zodErrors.array.contains", { count: Number(issue.maximum) });
              } else if (issue.inclusive) {
                message = t("zodErrors.array.containsAtMost", { count: Number(issue.maximum) });
              } else {
                message = t("zodErrors.array.containsLessThan", { count: Number(issue.maximum) });
              }
            } else if (issue.type === "string") {
              if (issue.exact) {
                message = t("zodErrors.string.contains", { count: Number(issue.maximum) });
              } else if (issue.inclusive) {
                message = t("zodErrors.string.containsAtMost", { count: Number(issue.maximum) });
              } else {
                message = t("zodErrors.string.containsUnder", { count: Number(issue.maximum) });
              }
            } else if (issue.type === "number" || issue.type === "bigint") {
              if (issue.exact) {
                message = t("zodErrors.number.exact", { number: issue.maximum });
              } else if (issue.inclusive) {
                message = t("zodErrors.number.lessThanOrEqual", { number: issue.maximum });
              } else {
                message = t("zodErrors.number.lessThan", { number: issue.maximum });
              }
            } else if (issue.type === "date") {
              if (issue.exact) {
                message = t("zodErrors.date.exact", { date: new Date(Number(issue.maximum)) });
              } else if (issue.inclusive) {
                message = t("zodErrors.date.smallerThanOrEqual", { date: new Date(Number(issue.maximum)) });
              } else {
                message = t("zodErrors.date.smallerThan", { date: new Date(Number(issue.maximum)) });
              }
            } else {
              message = t("zodErrors.invalid");
            }
            break;
          case ZodIssueCode.not_multiple_of:
            message = t("zodErrors.number.multipleOf", { multipleOf: issue.multipleOf });
            break;
          default:
            message = t("zodErrors.invalid");
        }
        return { message };
      }) as z.ZodErrorMap,
    [t],
  );

  return errorMap;
}
