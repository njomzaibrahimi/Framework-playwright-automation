import { useRouter } from "next/router";

import { RouteConfig } from "@/config/route.config";
import { AbilityContext } from "@/data/acl/ability.context";
import { AppAbilities } from "@/data/acl/app.ability";
import { WithPrivateAuthGuardProps, withPrivateAuthGuard } from "@/data/auth/withPrivateAuthGuard";

type Props = {
  canUse: AppAbilities;
  redirectTo?: string;
} & WithPrivateAuthGuardProps;

export const AclGuard = withPrivateAuthGuard(({ canUse, redirectTo, children }: React.PropsWithChildren<Props>) => {
  const ability = AbilityContext.useAbility();

  const router = useRouter();

  if (!ability.can(...canUse)) {
    router.replace(redirectTo || RouteConfig.home);
    return null;
  }

  return children;
});
