/* eslint-disable n/no-process-env */
import { AuthModels } from "@/data/auth/auth.models";
import { ArrayUtils } from "@/util/array.utils";

export const AppConfig = {
  isProduction: process.env.NODE_ENV === "production",
  api: {
    url: process.env.NEXT_PUBLIC_API_URL!,
  },
  i18nextDebug: true,
  log: {
    level: process.env.NEXT_PUBLIC_LOG_LEVEL ?? "error",
  },
  sentry: {
    enabled: process.env.NODE_ENV === "production",
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN!,
    environment: process.env.NEXT_PUBLIC_SENTRY_ENVIRONMENT!,
    tracesSampleRate: parseFloat(process.env.NEXT_PUBLIC_SENTRY_TRACES_SAMPLE_RATE ?? "1.0"),
    replaysSessionSampleRate: parseFloat(process.env.NEXT_PUBLIC_SENTRY_REPLAYS_SESSION_SAMPLE_RATE ?? "0.1"),
    replaysOnErrorSampleRate: parseFloat(process.env.NEXT_PUBLIC_SENTRY_REPLAYS_ON_ERROR_SAMPLE_RATE ?? "1.0"),
  },
  authCognito: {
    region: process.env.NEXT_PUBLIC_AUTH_COGNITO_REGION!,
    userPoolId: process.env.NEXT_PUBLIC_AUTH_COGNITO_USER_POOL_ID!,
    domain: process.env.NEXT_PUBLIC_AUTH_COGNITO_DOMAIN!,
    scope: ArrayUtils.fromCommaSeparatedStr(process.env.NEXT_PUBLIC_AUTH_COGNITO_SCOPE),
    userPoolWebClientId: process.env.NEXT_PUBLIC_AUTH_COGNITO_USER_POOL_WEB_CLIENT_ID!,
    cookieExpires: parseInt(process.env.NEXT_PUBLIC_AUTH_COGNITO_COOKIE_EXPIRES ?? "365", 10),
    debug: process.env.NEXT_PUBLIC_AUTH_COGNITO_DEBUG === "true",
  },
  authAuth0: {
    domain: process.env.NEXT_PUBLIC_AUTH_AUTH0_DOMAIN!,
    clientId: process.env.NEXT_PUBLIC_AUTH_AUTH0_CLIENT_ID!,
    audience: process.env.NEXT_PUBLIC_AUTH_AUTH0_AUDIENCE!,
  },
  auth: {
    provider: process.env.NEXT_PUBLIC_AUTH_PROVIDER as AuthModels.Provider,
    method: process.env.NEXT_PUBLIC_AUTH_METHOD as AuthModels.Method,
    loginRedirectPath: process.env.NEXT_PUBLIC_AUTH_LOGIN_REDIRECT_PATH!,
    logoutRedirectPath: process.env.NEXT_PUBLIC_AUTH_LOGOUT_REDIRECT_PATH!,
    socialRedirectPath: process.env.NEXT_PUBLIC_AUTH_CUSTOM_JWT_REDIRECT_PATH!,
  },
  googleAnalytics: {
    measurementId: process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_MEASUREMENT_ID,
  },
};
