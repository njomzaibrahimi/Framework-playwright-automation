import { AppRestClient } from "@/util/rest/clients/app-rest-client";

import { UserModels } from "./user.models";

export namespace UserApi {
  export const sync = async (authHeader: string) => {
    return AppRestClient.put(
      { resSchema: UserModels.SyncSchema },
      "/auth/sync",
      {},
      { headers: { Authorization: authHeader } },
    );
  };

  export const getProfile = () => {
    return AppRestClient.get({ resSchema: UserModels.ToUserTransform }, "/user-me");
  };
}
