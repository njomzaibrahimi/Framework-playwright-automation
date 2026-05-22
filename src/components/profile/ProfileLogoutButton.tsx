import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/buttons/Button/Button";
import { AuthContext } from "@/data/auth/auth.context";

export const ProfileLogoutButton = () => {
  const { useLogout } = AuthContext.useAuth();
  const { t } = useTranslation();

  return (
    <div className="mt-10 flex justify-center">
      <Button variant="primary" onPress={() => useLogout.mutate()} isLoading={useLogout.isPending} width="m">
        {t("profile.logoutBtn")}
      </Button>
    </div>
  );
};
