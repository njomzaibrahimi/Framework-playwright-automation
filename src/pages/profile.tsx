import { useTranslation } from "react-i18next";

import { Profile } from "@/components/profile/Profile";
import { AppHead } from "@/components/shared/head/AppHead";
import { ThinPageWrapper } from "@/components/shared/layout/ThinPageWrapper";
import { AuthGuard } from "@/data/auth/AuthGuard";

export default function ProfilePage() {
  const { t } = useTranslation();

  return (
    <>
      <AppHead title={t("profile.head.title")} description={t("profile.head.description")} />
      <AuthGuard type="private">
        <ThinPageWrapper>
          <Profile />
        </ThinPageWrapper>
      </AuthGuard>
    </>
  );
}
