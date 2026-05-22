import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";

import { ResetForgottenPasswordForm } from "@/components/auth/ResetForgottenPasswordForm";
import { AppHead } from "@/components/shared/head/AppHead";
import { ThinPageWrapper } from "@/components/shared/layout/ThinPageWrapper";
import { AuthGuard } from "@/data/auth/AuthGuard";

export default function ResetForgottenPassword() {
  const { query } = useRouter();
  const { code } = query;
  const { t } = useTranslation();

  if (typeof code !== "string" || !code) {
    return null;
  }

  return (
    <>
      <AppHead title={t("auth.resetPassword.head.title")} description={t("auth.resetPassword.head.description")} />
      <AuthGuard type="public-only">
        <ThinPageWrapper>
          <ResetForgottenPasswordForm code={code} />
        </ThinPageWrapper>
      </AuthGuard>
    </>
  );
}
