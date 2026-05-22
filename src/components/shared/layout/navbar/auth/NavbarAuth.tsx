import { Link as AriaLink } from "react-aria-components";
import { useTranslation } from "react-i18next";

import { ProfilePicture } from "@/components/shared/user/ProfilePicture";
import { TextButton } from "@/components/ui/buttons/TextButton/TextButton";
import { Link } from "@/components/ui/text/Link/Link";
import { Typography } from "@/components/ui/text/Typography/Typography";
import { AppConfig } from "@/config/app.config";
import { RouteConfig } from "@/config/route.config";
import { AuthCognitoReactUIUtils } from "@/data/auth/auth-cognito-react-ui/auth-cognito-react-ui.utils";
import { AuthContext } from "@/data/auth/auth.context";
import { UserStore } from "@/data/user/user.store";
import { UserUtils } from "@/data/user/user.utils";

export const NavbarAuth = () => {
  const { useLogin, useRegister, isInitializing, user } = AuthContext.useAuth();
  const { show: showProfilePicture } = UserStore.useShowProfilePicture();
  const { t } = useTranslation();

  if (isInitializing) {
    return null;
  }

  if (user) {
    return (
      <AriaLink className="flex items-center gap-5" href={RouteConfig.profile}>
        <Typography size="body-2">{UserUtils.getFullName(user)}</Typography>
        {showProfilePicture && <ProfilePicture user={user} width="40" height="40" />}
      </AriaLink>
    );
  }

  if (AppConfig.auth.method === "redirect") {
    return (
      <div className="flex items-center gap-8">
        <TextButton onPress={() => useLogin.mutate()}>{t("navbar.auth.login")}</TextButton>
        <TextButton onPress={() => useRegister.mutate()}>{t("navbar.auth.register")}</TextButton>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-8">
      <Link href={RouteConfig.login}>{t("navbar.auth.login")}</Link>
      {!AuthCognitoReactUIUtils.shouldUse() && <Link href={RouteConfig.register}>{t("navbar.auth.register")}</Link>}
    </div>
  );
};
