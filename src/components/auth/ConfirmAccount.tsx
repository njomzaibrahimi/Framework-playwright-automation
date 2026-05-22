import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import { useCallback, useEffect, useRef } from "react";
import { SubmitHandler } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/buttons/Button/Button";
import { TextInput } from "@/components/ui/inputs/Input/TextInput/TextInput";
import { useToast } from "@/components/ui/status/Toast/useToast";
import { Typography } from "@/components/ui/text/Typography/Typography";
import { RouteConfig } from "@/config/route.config";
import { AuthContext } from "@/data/auth/auth.context";
import { AuthModels } from "@/data/auth/auth.models";
import { useForm } from "@/hooks/useForm";

const ErrorState = dynamic(() => import("@/components/shared/layout/ErrorState").then((mod) => mod.ErrorState));

interface IProps {
  email: string;
  resendOnLoad?: boolean;
}

export const ConfirmAccount = ({ email, resendOnLoad }: IProps) => {
  const { t } = useTranslation();
  const router = useRouter();

  const { successToast, errorToast } = useToast();

  const hasResentOnLoad = useRef(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthModels.ConfirmForm>({
    zodSchema: AuthModels.ConfirmFormSchema,
  });

  const { useConfirm, useResendConfirm } = AuthContext.useAuth();

  const onSubmit: SubmitHandler<AuthModels.ConfirmForm> = async (values) => {
    useConfirm.mutate(
      { code: values.code, email },
      {
        onSuccess: () => {
          successToast({ text: t("auth.confirm.success") });
          router.push(RouteConfig.login);
        },
      },
    );
  };

  const onResend = useCallback(
    (silent?: boolean) => {
      if (useResendConfirm.isPending) {
        return;
      }

      useResendConfirm.mutate(
        { email },
        {
          onSuccess: () => {
            if (!silent) {
              successToast({ text: t("auth.confirm.resend.success") });
            }
          },
          onError: () => {
            if (!silent) {
              errorToast({ text: t("auth.confirm.resend.error") });
            }
          },
        },
      );
    },
    [email, t, useResendConfirm, successToast, errorToast],
  );

  useEffect(() => {
    if (!resendOnLoad) {
      return;
    }

    if (hasResentOnLoad.current) {
      return;
    }

    hasResentOnLoad.current = true;
    onResend(true);
  }, [resendOnLoad, onResend]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex w-full flex-col bg-elevation-background p-10">
      <Typography as="h2" size="title-1" variant="prominent-1" className="mb-8 text-center">
        {t("auth.confirm.title")}
      </Typography>

      <Typography size="body-2" className="mb-2">
        {email}
      </Typography>

      <TextInput
        label={t("auth.confirm.code.label")}
        error={errors.code?.message}
        formControl={{ control, name: "code" }}
      />

      <Button type="submit" isLoading={useConfirm.isPending} className="mt-5">
        {t("auth.confirm.submitBtn")}
      </Button>

      <Button type="button" onPress={() => onResend()} isLoading={useResendConfirm.isPending} className="mt-5">
        {t("auth.confirm.resend.btn")}
      </Button>

      {useConfirm.error ? <ErrorState error={useConfirm.error} className="mt-3 text-center" /> : null}
    </form>
  );
};
