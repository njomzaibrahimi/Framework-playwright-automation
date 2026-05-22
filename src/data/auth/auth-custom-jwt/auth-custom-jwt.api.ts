import { AuthModels } from "@/data/auth/auth.models";
import { AppRestClient } from "@/util/rest/clients/app-rest-client";

import { AuthCustomJWTErrors } from "./auth-custom-jwt.errors";
import { AuthCustomJWTModels } from "./auth-custom-jwt.models";

export namespace AuthCustomJWTApi {
  export const register = async (req: AuthCustomJWTModels.RegisterRequestDto) => {
    const reqDto = AuthCustomJWTModels.ToRegisterRequestDtoTransform.parse(req);
    return AppRestClient.post(
      {
        resSchema: AuthCustomJWTModels.ToRegisterResponseTransform,
        errorHandler: AuthCustomJWTErrors.Register,
      },
      "/auth/register",
      reqDto,
    );
  };

  export const login = async (req: AuthModels.LoginRequest) => {
    const reqDto = AuthCustomJWTModels.ToLoginRequestDtoTransform.parse(req);
    return AppRestClient.post(
      {
        resSchema: AuthCustomJWTModels.ToLoginResponseTransform,
        errorHandler: AuthCustomJWTErrors.Login,
      },
      "/auth/login",
      reqDto,
    );
  };

  export const forgotPassword = async (req: AuthModels.ForgotPasswordRequest) => {
    const reqDto = AuthModels.ToForgotPasswordRequestDtoTransform.parse(req);
    return AppRestClient.post(
      {
        resSchema: AuthModels.ToForgotPasswordResponseTransform,
      },
      "/auth-password/forgot",
      reqDto,
    );
  };

  export const resetPassword = async (req: AuthModels.ResetPasswordRequest) => {
    const reqDto = AuthCustomJWTModels.ToResetPasswordRequestDtoTransform.parse(req);
    return AppRestClient.post(
      {
        resSchema: AuthModels.ToResetPasswordResponseTransform,
      },
      "/auth-password/reset",
      reqDto,
    );
  };

  export const refresh = async (req: AuthModels.RefreshRequest) => {
    const reqDto = AuthCustomJWTModels.ToRefreshRequestDtoTransform.parse(req);
    return AppRestClient.post(
      {
        resSchema: AuthCustomJWTModels.ToRefreshResponseTransform,
      },
      "/users/refresh",
      reqDto,
    );
  };

  export const socialCredentials = async (req: AuthModels.SocialLoginProviderRequest) => {
    const socialProvider = getSocialProvider(req.provider);

    return AppRestClient.get(
      {
        resSchema: AuthModels.ToSocialCredentialsResponseTransform,
      },
      `/${socialProvider}/credentials`,
    );
  };

  export const socialLogin = async (req: AuthModels.SocialLoginCallbackRequest) => {
    const { code, provider, redirectUri } = req;

    if (!(code && provider && redirectUri)) {
      throw new Error("Invalid social login request");
    }

    const socialProvider = getSocialProvider(req.provider);

    return AppRestClient.get(
      {
        resSchema: AuthCustomJWTModels.ToLoginResponseTransform,
      },
      `/${socialProvider}/callback`,
      {
        params: {
          code,
          redirectUri,
        },
      },
    );
  };

  const getSocialProvider = (provider: AuthModels.SocialProvider) => {
    const providerMap: Partial<Record<typeof provider, "auth-social-google" | "auth-social-facebook">> = {
      google: "auth-social-google",
      facebook: "auth-social-facebook",
    };

    const socialProvider = providerMap[provider];
    if (!socialProvider) {
      throw new Error(`Unsupported social provider "${provider}"`);
    }

    return socialProvider;
  };
}
