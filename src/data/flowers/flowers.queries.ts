import { useQuery, useInfiniteQuery } from "@tanstack/react-query";

import { AuthContext } from "@/data/auth/auth.context";
import { SharedUtils } from "@/data/shared/shared.utils";

import { FlowersApi } from "./flowers.api";

export namespace FlowersQueries {
  // More in article: https://tkdodo.eu/blog/effective-react-query-keys
  export const keys = {
    all: ["flowers"] as const,
    list: () => [...keys.all, "list"] as const,
    count: () => [...keys.all, "count"] as const,
    userSightingsCount: (userId: string) => [...keys.all, "userSightingsCount", userId] as const,
  };

  export const useCount = () => {
    return useQuery({
      queryKey: keys.count(),
      queryFn: () => FlowersApi.getCount(),
    });
  };

  export const useFlowerList = () => {
    return useInfiniteQuery({
      initialPageParam: 1,
      queryKey: keys.list(),
      queryFn: (ctx) => FlowersApi.list(ctx.pageParam),
      getNextPageParam: SharedUtils.getNextPageParam,
    });
  };

  export const useGetUserSightingsCount = (userId: string) => {
    return useQuery({
      queryKey: keys.userSightingsCount(userId),
      queryFn: () => FlowersApi.getUserSightingsCount(userId),
    });
  };

  export const useGetMySightingsCount = () => {
    const { user } = AuthContext.useAuth();
    return useGetUserSightingsCount(user!.id);
  };
}
