import { useEffect, useState } from "react";

type UseIntersectionObserverProps = {
  onIntersection?: () => void;
} & IntersectionObserverInit;

export const useIntersectionObserver = ({
  onIntersection,
  root,
  rootMargin,
  threshold,
}: UseIntersectionObserverProps) => {
  const [ref, setRef] = useState<Element | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          onIntersection?.();
        }
      },
      { root, rootMargin, threshold },
    );

    if (ref) {
      observer.observe(ref);
    }

    return () => observer.disconnect();
  }, [ref, root, rootMargin, threshold, onIntersection]);

  return { setRef };
};
