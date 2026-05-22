import { useTranslation } from "react-i18next";

import { LoginForm } from "@/components/auth/LoginForm";
import { AppHead } from "@/components/shared/head/AppHead";
import { ThinPageWrapper } from "@/components/shared/layout/ThinPageWrapper";
import { AuthGuard } from "@/data/auth/AuthGuard";
import { CognitoAuthForm } from "@/data/auth/auth-cognito-react-ui/CognitoAuthForm";
import { AuthCognitoReactUIUtils } from "@/data/auth/auth-cognito-react-ui/auth-cognito-react-ui.utils";

export default function Login() {
  const { t } = useTranslation();

  let form = null;
  if (AuthCognitoReactUIUtils.shouldUse()) {
    form = <CognitoAuthForm />;
  } else {
    form = <LoginForm />;
  }

  return (
    <AuthGuard type="public-only">
      <AppHead title={t("auth.login.head.title")} description={t("auth.login.head.description")} />
      <ThinPageWrapper>{form}</ThinPageWrapper>
    </AuthGuard>
  );
}
