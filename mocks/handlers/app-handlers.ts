import { http, HttpResponse } from "msw";

import { AppConfig } from "@/config/app.config";
import { FlowersModels } from "@/data/flowers/flowers.models";

import { ApiMockUtils } from "./util";

export const handlers = [
  http.get(`${AppConfig.api.url}flowers`, ({ request }) => {
    const page = ApiMockUtils.getQueryParamNumber(request.url, "page", 1);

    const { pagination, data } = ApiMockUtils.paginate(ApiMockUtils.flowers, page);

    const response: FlowersModels.FlowerListDto = {
      flowers: data,
      meta: {
        pagination,
      },
    };

    return HttpResponse.json(response);
  }),
  http.get<{ userId: string }, FlowersModels.SightingListDto>(
    `${AppConfig.api.url}users/:userId/sightings`,
    ({ request, params }) => {
      const valid = ApiMockUtils.validateTokenRequest(request);
      if (!valid) {
        return ApiMockUtils.getErrorResponse("Invalid token", 401);
      }

      const page = ApiMockUtils.getQueryParamNumber(request.url, "page", 1);

      const userSightings = ApiMockUtils.sightings[params.userId] ?? [];

      const { pagination, data } = ApiMockUtils.paginate(userSightings, page);

      const response: FlowersModels.SightingListDto = {
        sightings: data,
        meta: {
          pagination,
        },
      };

      return HttpResponse.json(response);
    },
  ),
];
