import { z } from "zod";

import { AuthModels } from "@/data/auth/auth.models";

export namespace AuthCustomJWTModels {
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

  export const ToResetPasswordRequestDtoTransform = AuthModels.ResetPasswordRequestSchema.transform((req) => ({
    email: req.email,
    newPassword: req.password,
    code: req.code,
  }));

  export const ToRefreshRequestDtoTransform = AuthModels.RefreshRequestSchema.transform((req) => ({
    refreshToken: req.refreshToken,
  }));

  export const ToRefreshResponseTransform = ToLoginResponseTransform;
}
