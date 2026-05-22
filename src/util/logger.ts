import log from "loglevel";
import prefix from "loglevel-plugin-prefix";

import { AppConfig } from "@/config/app.config";

log.setLevel(AppConfig.log.level as log.LogLevelDesc);

prefix.reg(log);

prefix.apply(log, {
  template: "[%t] %l:",
  timestampFormatter: (date) => {
    return date.toISOString();
  },
});

export const logger = {
  info: (...args: unknown[]) => log.info(...args),
  debug: (...args: unknown[]) => log.debug(...args),
  warn: (...args: unknown[]) => log.warn(...args),
  error: (...args: unknown[]) => log.error(...args),
  trace: (...args: unknown[]) => log.trace(...args),
};
