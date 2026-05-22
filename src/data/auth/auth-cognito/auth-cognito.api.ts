import {
  confirmSignUp,
  resendSignUpCode,
  signIn,
  signInWithRedirect,
  signOut,
  resetPassword as cognitoResetPassword,
  confirmResetPassword,
  signUp,
} from "aws-amplify/auth";

import { AuthCognitoModels } from "@/data/auth/auth-cognito/auth-cognito.models";
import { AuthModels } from "@/data/auth/auth.models";

import { AuthCognitoErrors } from "./auth-cognito.errors";

export namespace AuthCognitoApi {
  export const register = async (req: AuthModels.RegisterRequest | void): Promise<AuthModels.RegisterResult | void> => {
    try {
      if (!req) {
        await signInWithRedirect();
        return undefined;
      }

      await signUp({
        username: req.email,
        password: req.password,
        options: {
          userAttributes: {
            email: req.email,
          },
        },
      });

      return { status: "requires-confirmation" };
    } catch (e) {
      AuthCognitoErrors.Register.rethrowError(e);
      throw e;
    }
  };

  export const login = async (req: AuthModels.LoginRequest | void) => {
    try {
      if (!req) {
        await signInWithRedirect();
      } else {
        const output = await signIn({
          username: req.email,
          password: req.password,
        });

        if (!output.isSignedIn) {
          throw new Error(output.nextStep.signInStep);
        }
      }
    } catch (e) {
      AuthCognitoErrors.Login.rethrowError(e);
      throw e;
    }
  };

  export const socialLogin = async (req: AuthModels.SocialLoginProviderRequest) => {
    try {
      const providerMap: Partial<Record<typeof req.provider, "Google" | "Facebook" | "Amazon" | "Apple">> = {
        google: "Google",
        facebook: "Facebook",
        amazon: "Amazon",
        apple: "Apple",
      };

      const provider = providerMap[req.provider];
      if (!provider) {
        await signInWithRedirect({ provider: { custom: req.provider } });
      } else {
        await signInWithRedirect({ provider: providerMap[req.provider] });
      }
    } catch (e) {
      AuthCognitoErrors.Login.rethrowError(e);
      throw e;
    }
  };

  export const confirm = async (req: AuthModels.ConfirmRequest) => {
    await confirmSignUp({ username: req.email, confirmationCode: req.code });
  };

  export const resendConfirm = async (req: AuthModels.ResendConfirmRequest) => {
    await resendSignUpCode({ username: req.email });
  };

  export const forgotPassword = async (req: AuthModels.ForgotPasswordRequest) => {
    await cognitoResetPassword({ username: req.email });
  };

  export const resetPassword = async (req: AuthCognitoModels.ResetPasswordRequest) => {
    try {
      if (!req.email) {
        throw new Error("Email is required for resetting password");
      }
      await confirmResetPassword({
        confirmationCode: req.code,
        username: req.email,
        newPassword: req.password,
      });
    } catch (e) {
      AuthCognitoErrors.ResetPassword.rethrowError(e);
      throw e;
    }
  };

  export const logout = async () => {
    await signOut();
  };
}
