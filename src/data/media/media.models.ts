import { AxiosProgressEvent } from "axios";
import { z } from "zod";

export namespace MediaModels {
  export enum Use {
    IMAGE = "image",
    VIDEO = "video",
  }

  export enum UploadMethod {
    POST = "POST",
    PUT = "PUT",
  }

  export const GetPresignedURLResponseSchema = z.object({
    uploadMethod: z.enum([UploadMethod.POST, UploadMethod.PUT]),
    mediaUrl: z.string(),
    uploadUrl: z.string(),
    fields: z.record(z.string()).optional(),
  });

  export type GetPresignedURLResponse = z.infer<typeof GetPresignedURLResponseSchema>;

  export interface PutUploadRequest {
    uploadUrl: string;
    file: File;
    onUploadProgress: (progressEvent: AxiosProgressEvent) => void;
    abortController?: AbortController;
  }

  export interface PostUploadRequest extends PutUploadRequest {
    fields: Record<string, string>;
  }
}
