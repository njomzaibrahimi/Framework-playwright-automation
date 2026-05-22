import clsx from "clsx";
import Image, { ImageProps } from "next/image";

import { UserModels } from "@/data/user/user.models";

type IProps = Partial<Omit<ImageProps, "src" | "alt">> & {
  user: UserModels.User | null | undefined;
};

export const ProfilePicture = ({ user, ...imageProps }: IProps) => {
  if (!user) {
    return null;
  }

  return (
    <Image
      src={user.profilePictureUrl}
      alt=""
      {...imageProps}
      className={clsx("rounded-full object-cover", imageProps.className)}
    />
  );
};
