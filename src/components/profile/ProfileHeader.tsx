import { useTranslation } from "react-i18next";

import { ProfilePicture } from "@/components/shared/user/ProfilePicture";
import { Typography } from "@/components/ui/text/Typography/Typography";
import { FlowersQueries } from "@/data/flowers/flowers.queries";
import { UserModels } from "@/data/user/user.models";
import { UserStore } from "@/data/user/user.store";
import { UserUtils } from "@/data/user/user.utils";

interface IProps {
  user: UserModels.User;
}

export const ProfileHeader = ({ user }: IProps) => {
  const { t } = useTranslation();

  const { data: sightingsCount } = FlowersQueries.useGetMySightingsCount();
  const { show: showProfilePicture } = UserStore.useShowProfilePicture();

  return (
    <section className="mb-10 flex items-center gap-7">
      {showProfilePicture && <ProfilePicture user={user} width="80" height="80" />}
      <div>
        <Typography size="title-1" variant="prominent-1" className="mb-1-5">
          {UserUtils.getFullName(user)}
        </Typography>
        {sightingsCount != null && (
          <Typography size="body-1">{t("profile.sightings", { count: sightingsCount.count })}</Typography>
        )}
      </div>
    </section>
  );
};
