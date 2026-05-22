import { useTranslation } from "react-i18next";

import { RegisterForm } from "@/components/auth/RegisterForm";
import { AppHead } from "@/components/shared/head/AppHead";
import { ThinPageWrapper } from "@/components/shared/layout/ThinPageWrapper";
import { AuthGuard } from "@/data/auth/AuthGuard";

export default function Register() {
  const { t } = useTranslation();

  return (
    <>
      <AppHead title={t("auth.register.head.title")} description={t("auth.register.head.description")} />
      <AuthGuard type="public-only">
        <ThinPageWrapper>
          <RegisterForm />
        </ThinPageWrapper>
      </AuthGuard>
    </>
  );
}
