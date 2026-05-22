import { AxiosError } from "axios";

import { logger } from "@/util/logger";

import { RestInterceptor } from "./rest-interceptor";

export const ResponseInterceptor = new RestInterceptor((client) => {
  return client.interceptors.response.use(
    (response) => {
      logger.info("Rest response", response.data, response?.config?.url, response?.status);

      return {
        ...response,
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
        data: response.data === "" ? undefined : response.data,
      };
    },
    (error: AxiosError) => {
      logger.error(
        `Rest response error: ${error?.response?.config?.url}`,
        error?.response?.data,
        error?.response?.status,
      );
      throw error;
    },
  );
});
