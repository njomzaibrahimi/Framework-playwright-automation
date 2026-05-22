import { useTranslation } from "react-i18next";

import { ToggleButton } from "@/components/ui/buttons/ToggleButton/ToggleButton";
import { UserStore } from "@/data/user/user.store";

export const ProfileShowPictureToggle = () => {
  const { show, toggle } = UserStore.useShowProfilePicture();
  const { t } = useTranslation();

  return (
    <ToggleButton isSelected={show} onChange={toggle}>
      {t("profile.showProfilePictureBtn")}
    </ToggleButton>
  );
};
