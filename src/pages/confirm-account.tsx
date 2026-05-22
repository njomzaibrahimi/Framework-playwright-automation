import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";

import { ConfirmAccount } from "@/components/auth/ConfirmAccount";
import { AppHead } from "@/components/shared/head/AppHead";
import { ThinPageWrapper } from "@/components/shared/layout/ThinPageWrapper";
import { AuthGuard } from "@/data/auth/AuthGuard";

export default function ConfirmAccountPage() {
  const { query } = useRouter();
  const { email, send } = query;
  const { t } = useTranslation();

  if (typeof email !== "string") {
    return null;
  }

  return (
    <>
      <AppHead title={t("auth.confirm.head.title")} description={t("auth.confirm.head.description")} />
      <AuthGuard type="public-only">
        <ThinPageWrapper>
          <ConfirmAccount email={email} resendOnLoad={send != null} />
        </ThinPageWrapper>
      </AuthGuard>
    </>
  );
}
