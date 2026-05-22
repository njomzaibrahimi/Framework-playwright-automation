import { useEffect, useRef } from "react";

import { useBreakpoint } from "@/hooks/useBreakpoint";

export function useScrollableListBox() {
  const ref = useRef<HTMLDivElement | null>(null);
  const isDesktop = useBreakpoint("t");

  useEffect(() => {
    const node = ref.current;
    if (!node || isDesktop) {
      return undefined;
    }

    const onPointerDownCapture = (e: PointerEvent) => {
      e.stopPropagation();
    };

    const onClickCapture = (e: MouseEvent) => {
      if ((e.currentTarget as HTMLDivElement)?.contains(e.target as Node) && e.target !== e.currentTarget) {
        (e.target as HTMLElement).click();
      }
    };

    node.addEventListener("pointerdown", onPointerDownCapture);
    node.addEventListener("click", onClickCapture);

    return () => {
      node.removeEventListener("pointerdown", onPointerDownCapture);
      node.removeEventListener("click", onClickCapture);
    };
  }, [ref, isDesktop]);

  return { ref };
}
