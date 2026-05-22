import { useMutation } from "@tanstack/react-query";
import { Amplify } from "aws-amplify";
import { fetchAuthSession } from "aws-amplify/auth";
import { Hub } from "aws-amplify/utils";
import { useCallback, useEffect, useRef, useState } from "react";

import { AuthContext } from "@/data/auth/auth.context";

import { AuthCognitoApi } from "./auth-cognito.api";
import { AuthCognitoUtils } from "./auth-cognito.utils";

export const AuthCognitoProvider = ({ children }: React.PropsWithChildren) => {
  const isConfigured = useRef(false);

  const [isLoggedIn, setIsLoggedIn] = useState<boolean | undefined>(undefined);

  const getSession = useCallback(async () => {
    try {
      return await fetchAuthSession();
    } catch {
      return null;
    }
  }, []);

  const useRegister = useMutation({
    mutationFn: AuthCognitoApi.register,
  });

  const useLogin = useMutation({
    mutationFn: AuthCognitoApi.login,
  });

  const useSocialLogin = useMutation({
    mutationFn: AuthCognitoApi.socialLogin,
  });

  const useConfirm = useMutation({
    mutationFn: AuthCognitoApi.confirm,
  });

  const useResendConfirm = useMutation({
    mutationFn: AuthCognitoApi.resendConfirm,
  });

  const useForgotPassword = useMutation({
    mutationFn: AuthCognitoApi.forgotPassword,
  });

  const useResetPassword = useMutation({
    mutationFn: AuthCognitoApi.resetPassword,
  });

  const useLogout = useMutation({
    mutationFn: AuthCognitoApi.logout,
  });

  const getAuthHeader = useCallback(async () => {
    const session = await getSession();
    if (session?.tokens) {
      return `Bearer ${session.tokens.accessToken.toString()}`;
    }

    return null;
  }, [getSession]);

  const onLogin = useCallback(async () => {
    setIsLoggedIn(true);
  }, []);

  const onLogout = useCallback(() => {
    setIsLoggedIn(false);
  }, []);

  const checkSession = useCallback(async () => {
    const session = await getSession();
    if (session?.tokens) {
      onLogin();
    } else {
      onLogout();
    }
  }, [getSession, onLogin, onLogout]);

  useEffect(() => {
    if (isConfigured.current) {
      return;
    }

    isConfigured.current = true;

    Hub.listen("auth", ({ payload: { event } }) => {
      switch (event) {
        case "signedIn":
        case "signInWithRedirect":
        case "signInWithRedirect_failure":
        case "signedOut":
          checkSession();
          break;
        default:
          break;
      }
    });

    Amplify.configure(AuthCognitoUtils.getAmplifyConfig());

    checkSession();
  }, [checkSession]);

  return (
    <AuthContext.Provider
      useRegister={useRegister}
      useLogin={useLogin}
      useSocialLogin={useSocialLogin}
      useResendConfirm={useResendConfirm}
      useForgotPassword={useForgotPassword}
      useResetPassword={useResetPassword}
      useConfirm={useConfirm}
      useLogout={useLogout}
      getAuthHeader={getAuthHeader}
      isLoggedIn={isLoggedIn === true}
      isInitializing={isLoggedIn === undefined}
      shouldPerformSync
    >
      {children}
    </AuthContext.Provider>
  );
};
