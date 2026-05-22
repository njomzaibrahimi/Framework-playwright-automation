import { DateTime } from "luxon";

export namespace DateUtils {
  const DATE_FORMAT = "dd/MM/yyyy";

  export function formatDate(date: Date, format = DATE_FORMAT): string {
    return DateTime.fromJSDate(date).toFormat(format);
  }
}
