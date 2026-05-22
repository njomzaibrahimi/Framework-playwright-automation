import { useMutation, useQuery } from "@tanstack/react-query";

import { AppQueryOptions } from "@/types/react-query";

import { UserApi } from "./user.api";

export namespace UserQueries {
  export const keys = {
    all: ["user"] as const,
    profile: () => [...keys.all, "profile"] as const,
  };

  export const useGetProfile = <TData>(options?: AppQueryOptions<typeof UserApi.getProfile, TData>) => {
    return useQuery({
      queryKey: keys.profile(),
      queryFn: UserApi.getProfile,
      ...options,
    });
  };

  export const useSync = () => {
    return useMutation({
      mutationFn: UserApi.sync,
    });
  };
}
