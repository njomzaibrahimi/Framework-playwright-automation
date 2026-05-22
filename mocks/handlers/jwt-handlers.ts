import { http, HttpResponse } from "msw";

import { AppConfig } from "@/config/app.config";
import { AuthCustomJWTModels } from "@/data/auth/auth-custom-jwt/auth-custom-jwt.models";
import { FlowersModels } from "@/data/flowers/flowers.models";
import { UserModels } from "@/data/user/user.models";

import { ApiMockUtils } from "./util";

export const handlers = [
  http.post<AuthCustomJWTModels.LoginResponseDto>(`${AppConfig.api.url}auth/register`, async ({ request }) => {
    const { email, password } = (await request.json()) as any;

    const existingUser = ApiMockUtils.users.find((user) => user.email === email);
    if (existingUser) {
      return ApiMockUtils.getErrorResponse("Email has already been taken", 409);
    }

    ApiMockUtils.users.push({
      id: (ApiMockUtils.users.length + 1).toString(),
      email,
      password,
    });

    const response = ApiMockUtils.loginUser(email);
    return HttpResponse.json(response);
  }),
  http.post<AuthCustomJWTModels.LoginResponseDto>(`${AppConfig.api.url}auth/login`, async (req) => {
    const { email, password } = (await req.request.json()) as any;
    const user = ApiMockUtils.users.find((user) => user.email === email && user.password === password);

    if (!user) {
      return ApiMockUtils.getErrorResponse("Invalid email/password", 401);
    }

    const response = ApiMockUtils.loginUser(email);
    return HttpResponse.json(response);
  }),
  http.put(`${AppConfig.api.url}auth/sync`, async () => {
    return HttpResponse.json({});
  }),
  http.get<AuthCustomJWTModels.LoginResponseDto>(`${AppConfig.api.url}auth/refresh`, async (req) => {
    const { refresh_token } = (await req.request.json()) as any;
    const parsedToken = ApiMockUtils.parseToken(refresh_token);
    if (!parsedToken) {
      return ApiMockUtils.getErrorResponse("Invalid refresh token", 401);
    }

    const response = ApiMockUtils.loginUser(parsedToken.email);
    return HttpResponse.json(response);
  }),
  http.get<never, UserModels.UserDto>(`${AppConfig.api.url}user-me`, async ({ request }) => {
    const email = ApiMockUtils.getEmailFromTokenRequest(request);
    if (!email) {
      return ApiMockUtils.getErrorResponse("Invalid token", 401);
    }

    const user = ApiMockUtils.users.find((user) => user.email === email);
    if (!user) {
      return ApiMockUtils.getErrorResponse("User not found", 404);
    }

    const response: UserModels.UserDto = {
      id: user.id,
      email: user.email,
    };

    return HttpResponse.json(response);
  }),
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
      const userId = Number(params.userId);

      const userSightings = ApiMockUtils.sightings[userId] ?? [];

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
