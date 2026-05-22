import dynamic from "next/dynamic";

import { LoadingState } from "@/components/shared/layout/LoadingState";
import { UserQueries } from "@/data/user/user.queries";

import { ProfileHeader } from "./ProfileHeader";
import { ProfileInfo } from "./ProfileInfo";
import { ProfileLogoutButton } from "./ProfileLogoutButton";
import { ProfileShowPictureToggle } from "./ProfileShowPictureToggle";

const ErrorState = dynamic(() => import("@/components/shared/layout/ErrorState").then((mod) => mod.ErrorState));

export const Profile = () => {
  const { data: user, isLoading, error, refetch } = UserQueries.useGetProfile();

  if (isLoading) {
    return <LoadingState />;
  }

  if (error || !user) {
    return <ErrorState error={error} onRetry={refetch} />;
  }

  return (
    <div className="bg-elevation-background px-20 py-14">
      <ProfileHeader user={user} />
      <ProfileInfo user={user} />
      <ProfileShowPictureToggle />
      <ProfileLogoutButton />
    </div>
  );
};
