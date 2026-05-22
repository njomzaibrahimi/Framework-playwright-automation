import { UserModels } from "./user.models";

export namespace UserUtils {
  export const getFullName = (user: UserModels.User): string => {
    const emailNamePart = user.email.split("@")[0];
    const names = emailNamePart.split(".");
    return names.map((name) => name[0].toUpperCase() + name.slice(1)).join(" ");
  };
}
