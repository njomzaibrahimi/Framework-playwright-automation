import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import { SubmitHandler } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/buttons/Button/Button";
import { PasswordInput } from "@/components/ui/inputs/Input/PasswordInput/PasswordInput";
import { TextInput } from "@/components/ui/inputs/Input/TextInput/TextInput";
import { useToast } from "@/components/ui/status/Toast/useToast";
import { Typography } from "@/components/ui/text/Typography/Typography";
import { RouteConfig } from "@/config/route.config";
import { AuthContext } from "@/data/auth/auth.context";
import { AuthModels } from "@/data/auth/auth.models";
import { useForm } from "@/hooks/useForm";

import { SocialLoginButtons } from "./SocialLoginButtons";

const ErrorState = dynamic(() => import("@/components/shared/layout/ErrorState").then((mod) => mod.ErrorState));

export const RegisterForm = () => {
  const { t } = useTranslation();
  const router = useRouter();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthModels.RegisterForm>({
    zodSchema: AuthModels.RegisterFormSchema,
  });

  const { successToast } = useToast();

  const { useRegister } = AuthContext.useAuth();

  const onSubmit: SubmitHandler<AuthModels.RegisterForm> = async (values) => {
    useRegister.mutate(values, {
      onSuccess: (result) => {
        successToast({ text: t("auth.register.successToast") });

        if (!result) {
          return;
        }

        if (result.status === "requires-login") {
          router.push(RouteConfig.login);
        } else if (result.status === "requires-confirmation") {
          router.push(RouteConfig.confirmAccount({ email: values.email }));
        }
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex w-full flex-col bg-elevation-background p-10">
      <Typography as="h2" size="title-1" variant="prominent-1" className="mb-8 text-center">
        {t("auth.register.title")}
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

      <Button type="submit" isLoading={useRegister.isPending} className="mt-5">
        {t("auth.register.submitBtn")}
      </Button>

      <SocialLoginButtons className="mt-2" />

      {useRegister.error ? <ErrorState error={useRegister.error} className="mt-3 text-center" /> : null}
    </form>
  );
};
