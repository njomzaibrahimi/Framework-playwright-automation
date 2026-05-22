import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";

import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { AppHead } from "@/components/shared/head/AppHead";
import { ThinPageWrapper } from "@/components/shared/layout/ThinPageWrapper";
import { AuthGuard } from "@/data/auth/AuthGuard";

export default function ForgotPassword() {
  const router = useRouter();
  const { emailHint } = router.query;
  const { t } = useTranslation();

  if (!router.isReady) {
    return null;
  }

  return (
    <>
      <AppHead title={t("auth.forgotPassword.head.title")} description={t("auth.forgotPassword.head.description")} />
      <AuthGuard type="public-only">
        <ThinPageWrapper>
          <ForgotPasswordForm emailHint={emailHint as string} />
        </ThinPageWrapper>
      </AuthGuard>
    </>
  );
}
