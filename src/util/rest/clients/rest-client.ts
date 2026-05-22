/* eslint-disable @typescript-eslint/no-explicit-any */
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, CreateAxiosDefaults } from "axios";
import { z } from "zod";

import { LoggingInterceptor } from "@/util/rest/interceptors/logging.interceptor";
import { ResponseInterceptor } from "@/util/rest/interceptors/response.interceptor";
import { RestInterceptor } from "@/util/rest/interceptors/rest-interceptor";
import { ErrorHandler, GeneralErrorCodes, SharedErrorHandler } from "@/util/vendor/error-handling";

interface RequestInfo<ZResDto extends z.ZodRawShape, ResDto, Res, ECodes extends string> {
  resSchema: z.ZodEffects<z.ZodObject<ZResDto, "strip", z.ZodTypeAny, ResDto>, Res> | z.ZodSchema<Res>;
  errorHandler?: ErrorHandler<ECodes>;
}

interface RequestConfig<IsRawRes extends boolean = false> {
  rawResponse?: IsRawRes;
}

type Response<Res, IsRawRes extends boolean = false> = IsRawRes extends true ? AxiosResponse<Res> : Res;

export class RestClient {
  private client: AxiosInstance;

  constructor({
    config,
    interceptors,
  }: {
    config?: CreateAxiosDefaults;
    interceptors?: RestInterceptor<any[]>[];
  } = {}) {
    this.client = axios.create(config);

    const defaultInterceptors = [LoggingInterceptor, ResponseInterceptor];

    this.attachInterceptors(defaultInterceptors);
    this.attachInterceptors(interceptors);
  }

  public attachInterceptors<T extends any[]>(interceptors?: RestInterceptor<T>[], ...args: T) {
    if (interceptors != null) {
      interceptors.forEach((interceptor) => this.attachInterceptor(interceptor, ...args));
    }
  }

  public attachInterceptor<T extends any[]>(interceptor: RestInterceptor<T>, ...args: T) {
    interceptor.addInterceptor(this.client, ...args);
  }

  public ejectInterceptor<T extends any[]>(interceptor: RestInterceptor<T>) {
    interceptor.removeInterceptor(this.client);
  }

  public async get<
    ZResDto extends z.ZodRawShape,
    ResDto,
    Res,
    ECodes extends string = GeneralErrorCodes,
    IsRawRes extends boolean = false,
  >(
    requestInfo: RequestInfo<ZResDto, ResDto, Res, ECodes>,
    url: string,
    requestConfig?: AxiosRequestConfig & RequestConfig<IsRawRes>,
  ): Promise<Response<Res, IsRawRes>> {
    return this.makeRequest(requestInfo, { ...requestConfig, method: "get", url });
  }

  public async post<
    ZResDto extends z.ZodRawShape,
    ResDto,
    Res,
    ECodes extends string = GeneralErrorCodes,
    IsRawRes extends boolean = false,
  >(
    requestInfo: RequestInfo<ZResDto, ResDto, Res, ECodes>,
    url: string,
    data?: any,
    requestConfig?: AxiosRequestConfig & RequestConfig<IsRawRes>,
  ): Promise<Response<Res, IsRawRes>> {
    return this.makeRequest(requestInfo, { ...requestConfig, method: "post", url, data });
  }

  public async patch<
    ZResDto extends z.ZodRawShape,
    ResDto,
    Res,
    ECodes extends string = GeneralErrorCodes,
    IsRawRes extends boolean = false,
  >(
    requestInfo: RequestInfo<ZResDto, ResDto, Res, ECodes>,
    url: string,
    data?: any,
    requestConfig?: AxiosRequestConfig & RequestConfig<IsRawRes>,
  ): Promise<Response<Res, IsRawRes>> {
    return this.makeRequest(requestInfo, { ...requestConfig, method: "patch", url, data });
  }

  public async put<
    ZResDto extends z.ZodRawShape,
    ResDto,
    Res,
    ECodes extends string = GeneralErrorCodes,
    IsRawRes extends boolean = false,
  >(
    requestInfo: RequestInfo<ZResDto, ResDto, Res, ECodes>,
    url: string,
    data?: any,
    requestConfig?: AxiosRequestConfig & RequestConfig<IsRawRes>,
  ): Promise<Response<Res, IsRawRes>> {
    return this.makeRequest(requestInfo, { ...requestConfig, method: "put", url, data });
  }

  public async delete<
    ZResDto extends z.ZodRawShape,
    ResDto,
    Res,
    ECodes extends string = GeneralErrorCodes,
    IsRawRes extends boolean = false,
  >(
    requestInfo: RequestInfo<ZResDto, ResDto, Res, ECodes>,
    url: string,
    data?: any,
    requestConfig?: AxiosRequestConfig & RequestConfig<IsRawRes>,
  ): Promise<Response<Res, IsRawRes>> {
    return this.makeRequest(requestInfo, { ...requestConfig, method: "delete", url, data });
  }

  private async makeRequest<
    ZResDto extends z.ZodRawShape,
    ResDto,
    Res,
    ECodes extends string = GeneralErrorCodes,
    IsRawRes extends boolean = false,
  >(
    requestInfo: RequestInfo<ZResDto, ResDto, Res, ECodes>,
    requestConfig: AxiosRequestConfig & RequestConfig<IsRawRes>,
  ): Promise<Response<Res, IsRawRes>> {
    try {
      const { rawResponse, ...config } = requestConfig;

      const res = await this.client(config);

      const resData = requestInfo.resSchema.parse(res.data);

      return (rawResponse ? { ...res, data: resData } : resData) as Response<Res, IsRawRes>;
    } catch (e) {
      const errorHandler = requestInfo.errorHandler ?? SharedErrorHandler;
      errorHandler.rethrowError(e);
      throw e;
    }
  }
}
