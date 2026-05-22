import { DefaultBodyType, HttpResponse, StrictRequest } from "msw";

import { FlowersModels } from "@/data/flowers/flowers.models";

export namespace ApiMockUtils {
  export function getErrorResponse(error: string, status: number) {
    return HttpResponse.json(
      {
        error,
      },
      {
        status,
      },
    );
  }

  export function paginate<T>(array: T[], page: number, limit: number = 10) {
    const offset = (page - 1) * limit;
    const data = array.slice(offset, offset + limit);
    const pagination = {
      next_page: page + 1,
      prev_page: page === 1 ? 1 : page - 1,
      total_pages: Math.ceil(array.length / limit),
      current_page: page,
    };

    return { data, pagination };
  }

  export function generateToken(email: string, expiresInHours?: number) {
    const prefix = `token|${email}`;
    if (expiresInHours === undefined) {
      return prefix;
    }

    const expires = new Date();
    expires.setHours(expires.getHours() + (expiresInHours ?? 24));
    return `${prefix}|${expires.getTime()}`;
  }

  export function parseToken(token: string) {
    const [, email, expires] = token.split("|");
    return { email, expires: new Date(Number(expires)) };
  }

  export function loginUser(email: string) {
    const accessToken = generateToken(email, 1);
    const refreshToken = generateToken(email);
    return { accessToken, refreshToken };
  }

  export function getQueryParamNumber(rawUrl: string, param: string, fallback: number) {
    const url = new URL(rawUrl);
    const value = url.searchParams.get(param);
    if (!value) {
      return fallback;
    }
    return Number(value);
  }

  export function getTokenFromRequest<T extends DefaultBodyType>(request: StrictRequest<T>): string | null {
    const token = request.headers.get("Authorization");
    return token;
  }

  export function validateTokenRequest<T extends DefaultBodyType>(request: StrictRequest<T>) {
    const token = getTokenFromRequest(request);
    return validateToken(token);
  }

  // works only for custom jwt mock, only use in jwt-handlers
  export function getEmailFromTokenRequest<T extends DefaultBodyType>(request: StrictRequest<T>) {
    const token = getTokenFromRequest(request);
    if (!token) {
      return null;
    }

    const { email, expires } = parseToken(token);
    if (!email) {
      return null;
    }

    if (expires < new Date()) {
      return null;
    }

    return email;
  }

  function validateToken(token: string | null): boolean {
    return token != null;
  }

  export const flowers = Array.from({ length: 102 }).map((_, id): FlowersModels.FlowerDto => {
    return {
      id,
      name: `Flower ${id}`,
      favorite: false,
      sightings: Math.round(Math.random() * 100),
      latin_name: `Flower ${id} latin name`,
      profile_picture: `https://picsum.photos/id/${id}/400/600`,
    };
  });

  export const users = [
    {
      id: "1",
      email: "example@test.com",
      password: "123456",
    },
  ];

  export const sightings: Record<string, FlowersModels.SightingDto[]> = {};

  sightings[users[0].id] = Array.from({ length: 5 }).map((_, id): FlowersModels.SightingDto => {
    return {
      id,
      name: `Sighting ${id}`,
      description: `Sighting ${id} description`,
      flower: flowers[id],
    };
  });
}
