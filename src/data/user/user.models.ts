import { z } from "zod";

export namespace UserModels {
  export const UserDtoSchema = z.object({
    id: z.string(),
    email: z.string(),
  });

  export type UserDto = z.infer<typeof UserDtoSchema>;

  export const ToUserTransform = UserDtoSchema.transform((user) => {
    return {
      id: user.id,
      email: user.email,
      profilePictureUrl: `https://i.pravatar.cc/150?u=${user.email}`,
    };
  });

  export type User = z.infer<typeof ToUserTransform>;

  export const SyncSchema = z.object({});
}
