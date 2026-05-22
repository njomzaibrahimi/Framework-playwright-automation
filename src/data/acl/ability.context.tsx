import { AbilityBuilder, createMongoAbility, RawRuleOf } from "@casl/ability";
import { PackRule, unpackRules } from "@casl/ability/extra";
import { useAbility as useCaslAbility } from "@casl/react";
import { createContext, useEffect, useState } from "react";

import { AppAbility } from "@/data/acl/app.ability";
import { AuthContext } from "@/data/auth/auth.context";

export namespace AbilityContext {
  const createAppAbilityBuilder = () => new AbilityBuilder<AppAbility>(createMongoAbility);

  const initialAppAbility = createAppAbilityBuilder().build();

  const Context = createContext<AppAbility>({} as never);

  export const { Consumer } = Context;

  export const Provider = ({ children }: React.PropsWithChildren<unknown>) => {
    const [ability, setAbility] = useState<AppAbility>(initialAppAbility);

    const { user } = AuthContext.useAuth();

    useEffect(() => {
      if (!user || !("aclRules" in user)) {
        return;
      }

      const { can, build } = createAppAbilityBuilder();
      const packedRules = user.aclRules as PackRule<RawRuleOf<AppAbility>>[];
      const rules = unpackRules(packedRules);
      rules.forEach(({ action, subject, conditions }) => {
        can(action, subject, conditions);
      });
      setAbility(build());
    }, [user, setAbility]);

    return <Context.Provider value={ability}>{children}</Context.Provider>;
  };

  export const useAbility = () => {
    const ability = useCaslAbility(Context);
    return ability;
  };
}
