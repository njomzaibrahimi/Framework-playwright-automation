import { AppRestClient } from "@/util/rest/clients/app-rest-client";

import { FlowersModels } from "./flowers.models";

export namespace FlowersApi {
  export const list = async (page: number) => {
    return AppRestClient.get(
      {
        resSchema: FlowersModels.ToFlowerListTransform,
      },
      "/flowers",
      {
        params: {
          page,
        },
      },
    );
  };

  export const getCount = async () => {
    return AppRestClient.get(
      {
        resSchema: FlowersModels.ToCountTransform,
      },
      "/flowers",
    );
  };

  export const getUserSightingsCount = async (userId: string) => {
    return AppRestClient.get(
      {
        resSchema: FlowersModels.ToSightingCountTransform,
      },
      `/users/${userId}/sightings`,
    );
  };
}
