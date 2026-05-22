import { useRouter } from "next/router";
import { useEffect } from "react";

export namespace RoutingUtils {
  export const getCompleteUrlFromPath = (
    path: string,
    { noTrailingSlash = false }: { noTrailingSlash?: boolean } = {},
  ) => {
    const url = new URL(path, window.location.origin).toString();
    if (noTrailingSlash) {
      return url.replace(/\/$/, "");
    }

    return url;
  };

  export const addQueryParams = (path: string, params: Record<string, string | number | boolean | undefined>) => {
    const sParams = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (value) {
        sParams.append(key, value.toString());
      }
    }

    return `${path}?${sParams.toString()}`;
  };

  export const useOnPageChange = (onPageChange: () => void) => {
    const router = useRouter();

    useEffect(() => {
      router.events.on("routeChangeComplete", onPageChange);
      return () => router.events.off("routeChangeComplete", onPageChange);
    }, [router.events, onPageChange]);
  };
}
