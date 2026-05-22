import { AxiosResponse } from "axios";

import { RestUtils } from "@/util/rest/rest.utils";

export namespace FileUtils {
  export const getObjectUrl = (data: Blob | AxiosResponse<Blob>, revokeTimeoutMs = 40_000) => {
    const url = URL.createObjectURL(data instanceof Blob ? data : data.data);
    setTimeout(() => URL.revokeObjectURL(url), revokeTimeoutMs);
    return url;
  };

  export const openFile = (data: Blob | AxiosResponse<Blob>, target = "_blank", revokeTimeoutMs?: number) => {
    const url = getObjectUrl(data, revokeTimeoutMs);
    window.open(url, target);
  };

  export const downloadFile = (data: Blob | AxiosResponse<Blob>, fileName?: string, revokeTimeoutMs?: number) => {
    const url = getObjectUrl(data, revokeTimeoutMs);
    const contentDispositionFileName =
      data instanceof Blob ? undefined : RestUtils.extractContentDispositionFilename(data.headers);

    const a = document.createElement("a");
    a.download = fileName ?? contentDispositionFileName ?? "download";
    a.rel = "noopener";
    a.href = url;

    setTimeout(() => a.dispatchEvent(new MouseEvent("click")));
  };
}
