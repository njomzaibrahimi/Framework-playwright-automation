import { useMutation } from "@tanstack/react-query";
import { useCallback, useEffect, useRef, useState } from "react";

import { AuthContext } from "@/data/auth/auth.context";

import { AuthCustomJWTApi } from "./auth-custom-jwt.api";

const accessTokenKey = "auth-custom-jwt-accessToken";
const refreshTokenKey = "auth-custom-jwt-refreshToken";

export const AuthCustomJWTProvider = ({ children }: React.PropsWithChildren) => {
  const shouldReadFromLocalStorage = useRef<boolean>(true);
  const [accessToken, setAccessToken] = useState<string | null | undefined>(undefined);

  const useRegister: AuthContext.Type["useRegister"] = useMutation({
    mutationFn: async (req) => {
      if (!req) {
        throw new Error("Custom JWT does not support register with redirect method");
      }

      const data = await AuthCustomJWTApi.register(req);
      onAccessTokenChange(data.accessToken);
      onRefreshTokenChange(data.refreshToken);
    },
  });

  const useLogin: AuthContext.Type["useLogin"] = useMutation({
    mutationFn: async (req) => {
      if (!req) {
        throw new Error("Custom JWT does not support login with redirect method");
      }

      const data = await AuthCustomJWTApi.login(req);
      onAccessTokenChange(data.accessToken);
      onRefreshTokenChange(data.refreshToken);
    },
  });

  const useSocialLogin: AuthContext.Type["useSocialLogin"] = useMutation({
    mutationFn: async (req) => {
      if (!req) {
        throw new Error("Custom JWT does not support social login with redirect method");
      }

      const data = await AuthCustomJWTApi.socialLogin(req);
      onAccessTokenChange(data.accessToken);
      onRefreshTokenChange(data.refreshToken);
    },
  });

  const useSocialCredentials: AuthContext.Type["useSocialCredentials"] = useMutation({
    mutationFn: AuthCustomJWTApi.socialCredentials,
  });

  const useForgotPassword: AuthContext.Type["useForgotPassword"] = useMutation({
    mutationFn: async (req) => {
      if (!req) {
        throw new Error("Custom jwt does not support forgot password with redirect method");
      }

      await AuthCustomJWTApi.forgotPassword(req);
    },
  });

  const useResetPassword: AuthContext.Type["useResetPassword"] = useMutation({
    mutationFn: async (req) => {
      if (!req) {
        throw new Error("Custom jwt does not support forgot password with redirect method");
      }

      await AuthCustomJWTApi.resetPassword(req);
    },
  });

  const useConfirm: AuthContext.Type["useConfirm"] = useMutation({
    mutationFn: async () => {
      throw new Error("Custom jwt does not support confirmation");
    },
  });

  const useResendConfirm: AuthContext.Type["useResendConfirm"] = useMutation({
    mutationFn: async () => {
      throw new Error("Custom jwt does not support confirmation");
    },
  });

  const useLogout: AuthContext.Type["useLogout"] = useMutation({
    mutationFn: async () => {
      onAccessTokenChange(null);
      onRefreshTokenChange(null);
    },
  });

  const useRefresh: AuthContext.Type["useRefresh"] = useMutation({
    mutationFn: async () => {
      const refreshToken = localStorage.getItem(refreshTokenKey);
      if (!refreshToken) {
        return;
      }

      // Need to clear the tokens from local storage, because in case the request fails for whatever
      // reason, we don't want to be stuck in an infinite loop retrying the last request.
      onAccessTokenChange(null);
      onRefreshTokenChange(null);

      const data = await AuthCustomJWTApi.refresh({ refreshToken });
      onAccessTokenChange(data.accessToken);
      onRefreshTokenChange(data.refreshToken);
    },
  });

  const isLoggedIn = !!accessToken;

  const isInitializing = accessToken === undefined;

  const onAccessTokenChange = useCallback((token: string | null) => {
    if (token) {
      localStorage.setItem(accessTokenKey, token);
    } else {
      localStorage.removeItem(accessTokenKey);
    }

    setAccessToken(token);
  }, []);

  const onRefreshTokenChange = useCallback((token: string | null) => {
    if (token) {
      localStorage.setItem(refreshTokenKey, token);
    } else {
      localStorage.removeItem(refreshTokenKey);
    }
  }, []);

  // read JWT from local storage
  useEffect(() => {
    if (!shouldReadFromLocalStorage.current) {
      return;
    }

    shouldReadFromLocalStorage.current = false;

    const token = localStorage.getItem(accessTokenKey);
    onAccessTokenChange(token);
  }, [onAccessTokenChange]);

  const getAuthHeader = useCallback(async () => {
    return `Bearer ${accessToken}`;
  }, [accessToken]);

  return (
    <AuthContext.Provider
      useRegister={useRegister}
      useLogin={useLogin}
      useSocialLogin={useSocialLogin}
      useForgotPassword={useForgotPassword}
      useResetPassword={useResetPassword}
      useResendConfirm={useResendConfirm}
      useConfirm={useConfirm}
      useLogout={useLogout}
      useRefresh={useRefresh}
      useSocialCredentials={useSocialCredentials}
      getAuthHeader={getAuthHeader}
      isLoggedIn={isLoggedIn}
      isInitializing={isInitializing}
      shouldPerformSync={false}
    >
      {children}
    </AuthContext.Provider>
  );
};
