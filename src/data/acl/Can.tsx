import { AbilityTuple, PureAbility } from "@casl/ability";
import { BoundCanProps, createContextualCan } from "@casl/react";

import { AbilityContext } from "@/data/acl/ability.context";
import { AppAbilities } from "@/data/acl/app.ability";

type CanAbility = PureAbility<AbilityTuple<AppAbilities[0], AppAbilities[1]>>;

const ContextualCan = createContextualCan<CanAbility>(AbilityContext.Consumer);

type Props = {
  use: AppAbilities;
} & Omit<BoundCanProps<CanAbility>, "do" | "I" | "on" | "a" | "an" | "this">;

export const Can = ({ use, ...props }: Props) => {
  const [action, subject] = use;

  return <ContextualCan {...props} do={action} on={subject} />;
};
