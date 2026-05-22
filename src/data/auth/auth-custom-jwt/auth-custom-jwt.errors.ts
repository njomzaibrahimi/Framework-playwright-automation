import axios from "axios";

import i18n from "@/config/i18n";
import { AuthErrors } from "@/data/auth/auth.errors";
import { RestUtils } from "@/util/rest/rest.utils";
import { ErrorHandler } from "@/util/vendor/error-handling";

export namespace AuthCustomJWTErrors {
  export const Login = new ErrorHandler<AuthErrors.LoginErrorCodes>([
    {
      code: "AUTH_LOGIN_INVALID_CREDENTIALS",
      condition: (e) => {
        if (axios.isAxiosError(e)) {
          return RestUtils.doesServerErrorMessageContain(e, "Invalid credentials");
        }

        return false;
      },
      getMessage: () => i18n.t("auth.login.invalidCredentials"),
    },
  ]);

  export const Register = new ErrorHandler<AuthErrors.RegisterErrorCodes>([
    {
      code: "AUTH_REGISTER_EMAIL_TAKEN",
      condition: (e) => {
        if (axios.isAxiosError(e)) {
          return RestUtils.doesServerErrorMessageContain(e, "Email already taken");
        }

        return false;
      },
      getMessage: () => i18n.t("auth.register.emailExists"),
    },
  ]);
}
