import { Authenticator, useAuthenticator } from "@aws-amplify/ui-react";
import { useMutation } from "@tanstack/react-query";
import { Amplify } from "aws-amplify";
import { fetchAuthSession } from "aws-amplify/auth";
import { useCallback, useEffect, useRef } from "react";

import { AuthContext } from "@/data/auth/auth.context";

import { AuthCognitoReactUIUtils } from "./auth-cognito-react-ui.utils";

export const AuthCognitoReactUIProvider = ({ children }: React.PropsWithChildren) => {
  return (
    <Authenticator.Provider>
      <CognitoReactUI>{children}</CognitoReactUI>
    </Authenticator.Provider>
  );
};

export const CognitoReactUI = ({ children }: React.PropsWithChildren) => {
  const isConfigured = useRef(false);

  const { signOut, authStatus } = useAuthenticator((context) => [context.route]);

  const isInitializing = authStatus === "configuring";
  const isLoggedIn = authStatus === "authenticated";

  const throwUnsupportedOperationError = () => {
    throw new Error(
      "Congito React UI doesn't support custom operations; please use the Authenticator component to handle register, login, and confirmation.",
    );
  };

  const useLogin: AuthContext.Type["useLogin"] = useMutation({
    mutationFn: async () => {
      throwUnsupportedOperationError();
    },
  });

  const useSocialLogin: AuthContext.Type["useSocialLogin"] = useMutation({
    mutationFn: async () => {
      throwUnsupportedOperationError();
    },
  });

  const useRegister: AuthContext.Type["useRegister"] = useMutation({
    mutationFn: async () => {
      throwUnsupportedOperationError();
    },
  });

  const useForgotPassword: AuthContext.Type["useForgotPassword"] = useMutation({
    mutationFn: async () => {
      throwUnsupportedOperationError();
    },
  });

  const useResetPassword: AuthContext.Type["useResetPassword"] = useMutation({
    mutationFn: async () => {
      throwUnsupportedOperationError();
    },
  });

  const useConfirm: AuthContext.Type["useConfirm"] = useMutation({
    mutationFn: async () => {
      throwUnsupportedOperationError();
    },
  });

  const useResendConfirm: AuthContext.Type["useResendConfirm"] = useMutation({
    mutationFn: async () => {
      throwUnsupportedOperationError();
    },
  });

  const getSession = useCallback(async () => {
    try {
      return await fetchAuthSession();
    } catch {
      return null;
    }
  }, []);

  const useLogout = useMutation({
    mutationFn: async () => {
      signOut();
    },
  });

  const getAuthHeader = useCallback(async () => {
    const session = await getSession();
    const { accessToken } = session?.tokens ?? {};
    if (session && accessToken) {
      return `Bearer ${accessToken.toString()}`;
    }

    return null;
  }, [getSession]);

  useEffect(() => {
    if (isConfigured.current) {
      return;
    }

    isConfigured.current = true;

    const amplifyConfig = AuthCognitoReactUIUtils.getAmplifyConfig();

    Amplify.configure(amplifyConfig);
  }, []);

  return (
    <AuthContext.Provider
      useLogin={useLogin}
      useSocialLogin={useSocialLogin}
      useRegister={useRegister}
      useForgotPassword={useForgotPassword}
      useResetPassword={useResetPassword}
      useConfirm={useConfirm}
      useResendConfirm={useResendConfirm}
      useLogout={useLogout}
      getAuthHeader={getAuthHeader}
      isLoggedIn={isLoggedIn === true}
      isInitializing={isInitializing}
      shouldPerformSync
    >
      {children}
    </AuthContext.Provider>
  );
};
