import { useRouter } from "next/router";
import { useCallback, useEffect, useState } from "react";

import { RouteConfig } from "@/config/route.config";
import { AuthContext } from "@/data/auth/auth.context";
import { AuthModels } from "@/data/auth/auth.models";
import { AuthUtils } from "@/data/auth/auth.utils";

export default function SocialRedirect() {
  const router = useRouter();
  const provider = router.query.provider as AuthModels.SocialProvider;
  const code = router.query.code as string;

  const { useSocialLogin, isLoggedIn } = AuthContext.useAuth();

  const [isInitialLoading, setIsInitialLoading] = useState(true);

  const handleLogin = useCallback(async () => {
    await useSocialLogin.mutateAsync({
      provider,
      code,
      redirectUri: AuthUtils.getRedirectUri(provider),
    });
    await router.push(RouteConfig.home);
  }, [router, provider, code, useSocialLogin]);

  useEffect(() => {
    if (!isInitialLoading || isLoggedIn) {
      return;
    }

    setIsInitialLoading(false);
    handleLogin();
  }, [handleLogin, isInitialLoading, isLoggedIn]);

  return null;
}
