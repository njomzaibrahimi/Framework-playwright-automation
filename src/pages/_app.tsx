import { DehydratedState, HydrationBoundary, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import { useReportWebVitals } from "next/web-vitals";
import { useEffect, useState } from "react";
import { RouterProvider } from "react-aria";
import { useTranslation } from "react-i18next";

import GoogleAnalytics from "@/components/googleAnalytics/GoogleAnalytics";
import { DefaultAppHead } from "@/components/shared/head/DefaultAppHead";
import { PageWrapper } from "@/components/shared/layout/PageWrapper";
import { ToastContainer } from "@/components/ui/status/Toast/Toast";
import { UIConfig } from "@/components/ui/uiConfig.context";
import { initA11y } from "@/config/inits/a11y";
import { initSentry } from "@/config/inits/sentry";
import { QueryConfig } from "@/config/query.config";
import { AbilityContext } from "@/data/acl/ability.context";
import { getAuthProvider } from "@/data/auth/auth.context";
import { useAPIMocks } from "@/mocks/useAPIMocks";
import Providers from "@/providers";
import { AppErrorBoundary } from "@/providers/AppErrorBoundary";
import { Fonts } from "@/styles/font";
import "@/styles/globals.css";
import { logger } from "@/util/logger";

initSentry();
initA11y();

const AuthProvider = getAuthProvider();

export default function App({ Component, pageProps }: AppProps<{ dehydratedState: DehydratedState }>) {
  const mocksInitialized = useAPIMocks();
  const { i18n } = useTranslation();
  const router = useRouter();

  const [queryClient] = useState(() => new QueryClient(QueryConfig));

  useEffect(() => {
    i18n.on("languageChanged", (lng) => {
      if (typeof document !== "undefined") {
        document.documentElement.setAttribute("lang", lng);
      }
    });
  }, [i18n]);

  useReportWebVitals((metric) => {
    logger.info("Web vitals", metric);
  });

  if (!mocksInitialized) {
    return null;
  }

  return (
    <>
      <GoogleAnalytics />
      <AppErrorBoundary>
        <Providers
          providers={[
            { provider: QueryClientProvider, props: { client: queryClient } },
            {
              provider: HydrationBoundary,
              props: { state: pageProps.dehydratedState },
            },
            { provider: RouterProvider, props: { navigate: (href, opts) => router.push(href, undefined, opts) } },
            { provider: AuthProvider },
            { provider: AbilityContext.Provider },
            { provider: UIConfig.Provider },
          ]}
        >
          <Fonts />
          <DefaultAppHead />
          <PageWrapper>
            <Component {...pageProps} />
            <ToastContainer />
          </PageWrapper>
        </Providers>
      </AppErrorBoundary>
    </>
  );
}
