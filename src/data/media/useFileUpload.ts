import { useRef, useState } from "react";

import { MediaModels } from "@/data/media/media.models";
import { MediaQueries } from "@/data/media/media.queries";
import { logger } from "@/util/logger";
import { ApplicationException, GeneralErrorCodes, SharedErrorHandler } from "@/util/vendor/error-handling";

type FileUploadError = ApplicationException<GeneralErrorCodes>;
interface FileUploadData {
  url: string;
}

interface IProps {
  onSuccess?: (data: FileUploadData) => void;
  onError?: (err: FileUploadError) => void;
}

type FileUploadState =
  | {
      state: "idle";
    }
  | {
      state: "uploading";
      progress: number;
    }
  | {
      state: "uploaded";
      data: FileUploadData;
    }
  | {
      state: "error";
      error: FileUploadError;
    };

export const useFileUpload = (use: MediaModels.Use, { onError, onSuccess }: IProps = {}) => {
  const useGetPresignedUrl = MediaQueries.useGetPresignedUrl();
  const useUploadPut = MediaQueries.useUploadPut();
  const useUploadPost = MediaQueries.useUploadPost();

  const [uploadState, setUploadState] = useState<FileUploadState>({
    state: "idle",
  });

  const abortController = useRef<AbortController | null>(null);

  const cancelUpload = () => {
    if (abortController) {
      abortController.current?.abort();
      abortController.current = null;
    }
  };

  const uploadFile = async (file: File) => {
    try {
      const presignedUrlData = await useGetPresignedUrl.mutateAsync(use);

      setUploadState({ state: "uploading", progress: 0 });

      abortController.current = new AbortController();

      const request: MediaModels.PutUploadRequest = {
        file,
        uploadUrl: presignedUrlData.uploadUrl,
        onUploadProgress: ({ loaded, total }) => {
          if (total == null || !abortController.current) {
            return;
          }

          const progress = Math.round((loaded / total) * 100);
          setUploadState({ state: "uploading", progress });
        },
        abortController: abortController.current,
      };

      if (presignedUrlData.uploadMethod === MediaModels.UploadMethod.POST) {
        await useUploadPost.mutateAsync({
          ...request,
          fields: presignedUrlData.fields ?? {},
        });
      } else {
        await useUploadPut.mutateAsync(request);
      }

      const data = { url: presignedUrlData.mediaUrl };
      onSuccess?.(data);
      setUploadState({ state: "uploaded", data });
    } catch (err) {
      const error = SharedErrorHandler.getError(err)!;
      logger.error("Error uploading file", error);

      onError?.(error);
      setUploadState({ state: "error", error });
    } finally {
      abortController.current = null;
    }
  };

  return {
    uploadState,
    uploadFile,
    cancelUpload,
  };
};
