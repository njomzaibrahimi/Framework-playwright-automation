import { z } from "zod";

import i18n from "@/config/i18n";
import { AuthModels } from "@/data/auth/auth.models";
import { SharedModels } from "@/data/shared/shared.models";

export namespace AuthCognitoModels {
  export const ToRegisterRequestDtoTransform = AuthModels.RegisterRequestSchema.transform((req) => ({
    email: req.email,
    password: req.password,
  }));

  export type RegisterRequestDto = z.infer<typeof ToRegisterRequestDtoTransform>;

  export const RegisterResponseDtoSchema = z.object({
    accessToken: z.string(),
    refreshToken: z.string(),
  });

  export type RegisterResponseDto = z.infer<typeof RegisterResponseDtoSchema>;

  export const ToRegisterResponseTransform = RegisterResponseDtoSchema.transform((res) => ({
    accessToken: res.accessToken,
    refreshToken: res.refreshToken,
  }));

  export type RegisterResponse = z.infer<typeof ToRegisterResponseTransform>;

  export const ToLoginRequestDtoTransform = AuthModels.LoginRequestSchema.transform((req) => ({
    email: req.email,
    password: req.password,
  }));

  export type LoginRequestDto = z.infer<typeof ToLoginRequestDtoTransform>;

  export type LoginResponse = RegisterResponse;

  export const LoginResponseDtoSchema = RegisterResponseDtoSchema;

  export const ToLoginResponseTransform = ToRegisterResponseTransform;

  export type LoginResponseDto = z.infer<typeof LoginResponseDtoSchema>;

  export const ResetPasswordRequestSchema = z.object({
    code: z
      .string()
      .min(1, i18n.t("auth.resetPassword.code.required"))
      .length(6, i18n.t("auth.resetPassword.code.sixCharacters")),
    email: SharedModels.OptionalEmailModel,
    password: SharedModels.PasswordModel,
  });

  export type ResetPasswordRequest = z.infer<typeof ResetPasswordRequestSchema>;
}
