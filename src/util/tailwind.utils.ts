import { Config } from "tailwindcss";
import resolveConfig from "tailwindcss/resolveConfig";

import config from "@/../tailwind.config";

export namespace TailwindUtils {
  export const resolvedConfig = resolveConfig(config as unknown as Config);
}
