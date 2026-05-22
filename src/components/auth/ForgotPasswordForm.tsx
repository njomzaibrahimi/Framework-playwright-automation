import dynamic from "next/dynamic";
import { SubmitHandler } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/buttons/Button/Button";
import { TextInput } from "@/components/ui/inputs/Input/TextInput/TextInput";
import { useToast } from "@/components/ui/status/Toast/useToast";
import { Typography } from "@/components/ui/text/Typography/Typography";
import { AuthContext } from "@/data/auth/auth.context";
import { AuthModels } from "@/data/auth/auth.models";
import { useForm } from "@/hooks/useForm";

const ErrorState = dynamic(() => import("@/components/shared/layout/ErrorState").then((mod) => mod.ErrorState));

interface IProps {
  emailHint?: string;
}

export const ForgotPasswordForm = ({ emailHint }: IProps) => {
  const { t } = useTranslation();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthModels.ForgotPasswordRequest>({
    zodSchema: AuthModels.ForgotPasswordRequestSchema,
    defaultValues: {
      email: emailHint,
    },
  });

  const { useForgotPassword } = AuthContext.useAuth();

  const { successToast } = useToast();

  const onSubmit: SubmitHandler<AuthModels.ForgotPasswordRequest> = async (values) => {
    useForgotPassword.mutate(values, {
      onSuccess: () => {
        successToast({ text: t("auth.forgotPassword.successToast") });
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex w-full flex-col bg-elevation-background p-10">
      <Typography as="h2" size="title-1" variant="prominent-1" className="mb-2 text-center">
        {t("auth.forgotPassword.title")}
      </Typography>

      <Typography size="body-3" className="mb-8 text-center">
        {t("auth.forgotPassword.description")}
      </Typography>

      <TextInput
        className="mb-2"
        label={t("auth.shared.email.label")}
        error={errors.email?.message}
        type="email"
        formControl={{ control, name: "email" }}
      />

      <Button type="submit" isLoading={useForgotPassword.isPending} className="mt-5">
        {t("auth.forgotPassword.submitBtn")}
      </Button>

      {useForgotPassword.error ? <ErrorState error={useForgotPassword.error} className="mt-3 text-center" /> : null}
    </form>
  );
};
