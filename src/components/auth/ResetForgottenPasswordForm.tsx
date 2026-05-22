import dynamic from "next/dynamic";
import { useRouter } from "next/router";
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

const ErrorState = dynamic(() => import("@/components/shared/layout/ErrorState").then((mod) => mod.ErrorState));

interface IProps {
  code: string;
}

export const ResetForgottenPasswordForm = ({ code }: IProps) => {
  const { t } = useTranslation();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthModels.ResetPasswordRequest>({
    zodSchema: AuthModels.ResetPasswordRequestSchema,
    defaultValues: {
      code,
    },
  });

  const router = useRouter();
  const { useResetPassword } = AuthContext.useAuth();

  const { successToast } = useToast();

  const onSubmit: SubmitHandler<AuthModels.ResetPasswordRequest> = async (values) => {
    useResetPassword.mutate(values, {
      onSuccess: () => {
        successToast({ text: t("auth.resetPassword.successToast") });
        router.push(RouteConfig.login);
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex w-full flex-col bg-elevation-background p-10">
      <Typography as="h2" size="title-1" variant="prominent-1" className="mb-2 text-center">
        {t("auth.resetPassword.title")}
      </Typography>

      <Typography size="body-3" className="mb-8 text-center">
        {t("auth.resetPassword.description")}
      </Typography>

      <TextInput
        label={t("auth.resetPassword.code.label")}
        type="text"
        error={errors.code?.message}
        formControl={{ control, name: "code" }}
      />

      <PasswordInput
        label={t("auth.resetPassword.newPassword.label")}
        error={errors.password?.message}
        formControl={{ control, name: "password" }}
      />

      <Button type="submit" isLoading={useResetPassword.isPending} className="mt-5">
        {t("auth.resetPassword.submitBtn")}
      </Button>

      {useResetPassword.error ? <ErrorState error={useResetPassword.error} className="mt-3 text-center" /> : null}

      <Link href={RouteConfig.forgotPassword({ emailHint: "" })} className="mt-2">
        {t("auth.resetPassword.noEmailLink")}
      </Link>
    </form>
  );
};
