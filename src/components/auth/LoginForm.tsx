import dynamic from "next/dynamic";
import { useState } from "react";
import { SubmitHandler } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/buttons/Button/Button";
import { PasswordInput } from "@/components/ui/inputs/Input/PasswordInput/PasswordInput";
import { TextInput } from "@/components/ui/inputs/Input/TextInput/TextInput";
import { useToast } from "@/components/ui/status/Toast/useToast";
import { Link } from "@/components/ui/text/Link/Link";
import { Typography } from "@/components/ui/text/Typography/Typography";
import { RouteConfig } from "@/config/route.config";
import { AuthContext } from "@/data/auth/auth.context";
import { AuthModels } from "@/data/auth/auth.models";
import { useForm } from "@/hooks/useForm";

import { SocialLoginButtons } from "./SocialLoginButtons";

const ErrorState = dynamic(() => import("@/components/shared/layout/ErrorState").then((mod) => mod.ErrorState));

export const LoginForm = () => {
  const { t } = useTranslation();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthModels.LoginRequest>({
    zodSchema: AuthModels.LoginRequestSchema,
  });

  const { useLogin } = AuthContext.useAuth();

  const { successToast } = useToast();

  const [lastSubmittedEmail, setLastSubmittedEmail] = useState<string | null>(null);

  const onSubmit: SubmitHandler<AuthModels.LoginRequest> = async (values) => {
    setLastSubmittedEmail(values.email);
    useLogin.mutate(values, {
      onSuccess: () => {
        successToast({ text: t("auth.login.successToast") });
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex w-full flex-col bg-elevation-background p-10">
      <Typography as="h2" size="title-1" variant="prominent-1" className="mb-8 text-center">
        {t("auth.login.title")}
      </Typography>

      <TextInput
        className="mb-2"
        label={t("auth.shared.email.label")}
        error={errors.email?.message}
        type="email"
        formControl={{ control, name: "email" }}
      />

      <PasswordInput
        label={t("auth.shared.password.label")}
        error={errors.password?.message}
        formControl={{ control, name: "password" }}
      />

      <Button type="submit" isLoading={useLogin.isPending} className="mt-5">
        {t("auth.login.submitBtn")}
      </Button>

      <SocialLoginButtons className="mt-2" />

      {useLogin.error ? <ErrorState error={useLogin.error} className="mt-3 text-center" /> : null}

      <Link href={RouteConfig.forgotPassword()} className="mt-2">
        {t("auth.forgotPassword.link")}
      </Link>

      {useLogin.error?.code === "NOT_CONFIRMED" && lastSubmittedEmail ? (
        <div className="mt-3 text-center">
          <Link
            href={RouteConfig.confirmAccount({
              email: lastSubmittedEmail,
              send: true,
            })}
          >
            {t("auth.login.confirmAccount")}
          </Link>
        </div>
      ) : null}
    </form>
  );
};
