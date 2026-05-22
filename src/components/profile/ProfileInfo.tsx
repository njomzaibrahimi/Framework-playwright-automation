import { useTranslation } from "react-i18next";

import { UserModels } from "@/data/user/user.models";
import { UserUtils } from "@/data/user/user.utils";

import { ProfileInfoRow } from "./ProfileInfoRow";

interface IProps {
  user: UserModels.User;
}

export const ProfileInfo = ({ user }: IProps) => {
  const { t } = useTranslation();

  return (
    <section className="flex flex-col gap-8">
      <ProfileInfoRow label={t("profile.fullName")} value={UserUtils.getFullName(user)} />
    </section>
  );
};
