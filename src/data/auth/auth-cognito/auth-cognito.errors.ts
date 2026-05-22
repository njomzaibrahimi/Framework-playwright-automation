import i18n from "@/config/i18n";
import { AuthErrors } from "@/data/auth/auth.errors";
import { StringUtils } from "@/util/string.utils";
import { ErrorHandler } from "@/util/vendor/error-handling";

export namespace AuthCognitoErrors {
  export const Login = new ErrorHandler<AuthErrors.LoginErrorCodes>([
    {
      code: "AUTH_LOGIN_INVALID_CREDENTIALS",
      condition: (e) => {
        if (e instanceof Error) {
          return StringUtils.containsCaseInsensitive(e.message, "Invalid credentials");
        }

        return false;
      },
      getMessage: () => i18n.t("auth.login.invalidCredentials"),
    },
    {
      code: "NOT_CONFIRMED",
      condition: (e) => {
        if (e instanceof Error) {
          return StringUtils.containsCaseInsensitive(e.message, "CONFIRM_SIGN_UP");
        }

        return false;
      },
      getMessage: () => i18n.t("auth.login.notConfirmed"),
    },
  ]);

  const weakPasswordCondition = (e: unknown) => {
    if (e instanceof Error) {
      return StringUtils.containsCaseInsensitive(e.message, "Password does not conform to policy");
    }

    return false;
  };

  export const Register = new ErrorHandler<AuthErrors.RegisterErrorCodes>([
    {
      code: "AUTH_REGISTER_EMAIL_TAKEN",
      condition: (e) => {
        if (e instanceof Error) {
          return StringUtils.containsCaseInsensitive(e.message, "An account with the given email already exists");
        }

        return false;
      },
      getMessage: () => i18n.t("auth.register.emailExists"),
    },
    {
      code: "WEAK_PASSWORD",
      condition: weakPasswordCondition,
      getMessage: () => i18n.t("auth.shared.password.weak"),
    },
  ]);

  export const ResetPassword = new ErrorHandler<AuthErrors.ResetPasswordErrorCodes>([
    {
      code: "INVALID_CODE",
      condition: (e) => {
        if (e instanceof Error) {
          return StringUtils.containsCaseInsensitive(e.message, "Invalid verification code provided, please try again");
        }

        return false;
      },
      getMessage: () => i18n.t("auth.forgotPassword.invalidCode"),
    },
    {
      code: "WEAK_PASSWORD",
      condition: weakPasswordCondition,
      getMessage: () => i18n.t("auth.shared.password.weak"),
    },
  ]);
}
