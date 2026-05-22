import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/buttons/Button/Button";
import { AuthContext } from "@/data/auth/auth.context";
import { AuthModels } from "@/data/auth/auth.models";
import { AuthUtils } from "@/data/auth/auth.utils";

interface IProps {
  className?: string;
}

export const SocialLoginButtons = ({ className }: IProps) => {
  const { useSocialCredentials } = AuthContext.useAuth();
  const { t } = useTranslation();
  const router = useRouter();

  const handleSocialLogin = async (provider: AuthModels.SocialProvider) => {
    const credentials = await useSocialCredentials?.mutateAsync({ provider });
    if (!credentials) {
      return;
    }

    const url = AuthUtils.generateLoginUrl(provider, credentials);
    router.push(url);
  };

  return (
    <div>
      <Button onPress={() => handleSocialLogin("google")} className={className} variant="outlined">
        {t("auth.shared.socials.google")}
      </Button>
      <Button onPress={() => handleSocialLogin("facebook")} className={className} variant="outlined">
        {t("auth.shared.socials.facebook")}
      </Button>
    </div>
  );
};
