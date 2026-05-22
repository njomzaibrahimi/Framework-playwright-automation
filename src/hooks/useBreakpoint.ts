import { useMediaQuery } from "react-responsive";

import { TailwindUtils } from "@/util/tailwind.utils";

type Breakpoint = "sm" | "dm" | "t" | "dd" | "dl";

const breakpoints = TailwindUtils.resolvedConfig.theme?.screens as Record<Breakpoint, string>;

export function useBreakpoint(breakpointKey: Breakpoint) {
  if (!breakpoints) {
    throw new Error("Tailwind config is missing theme.screens");
  }

  const bool = useMediaQuery({
    query: `(min-width: ${breakpoints[breakpointKey]})`,
  });

  return bool;
}
