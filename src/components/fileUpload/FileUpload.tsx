import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/buttons/Button/Button";
import { useToast } from "@/components/ui/status/Toast/useToast";
import { Link } from "@/components/ui/text/Link/Link";
import { Typography } from "@/components/ui/text/Typography/Typography";
import { MediaModels } from "@/data/media/media.models";
import { useFileUpload } from "@/data/media/useFileUpload";

export const FileUpload = () => {
  const { t } = useTranslation();

  const { successToast, errorToast } = useToast();

  const [fileToUpload, setFileToUpload] = useState<File | null>(null);
  const { uploadFile, uploadState, cancelUpload } = useFileUpload(MediaModels.Use.IMAGE, {
    onSuccess: () => {
      successToast({ text: t("fileUpload.success") });
    },
    onError: (e) => {
      errorToast({ text: t("fileUpload.error", { error: e }) });
    },
  });

  const onFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setFileToUpload(file);
  };

  const onSubmit = async () => {
    if (!fileToUpload) {
      return;
    }

    await uploadFile(fileToUpload);
  };

  return (
    <div>
      <Typography size="headline-1" as="h2" className="mb-8">
        {t("fileUpload.heading")}
      </Typography>

      <div className="flex gap-4">
        <form
          className="flex-[3]"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
        >
          <label htmlFor="upload-file" className="mb-4 block">
            <Typography size="label-2" as="span">
              {t("fileUpload.label")}
            </Typography>
          </label>

          <input type="file" id="upload-file" onChange={onFileChange} />

          {fileToUpload && (
            <Button
              isDisabled={!fileToUpload}
              isLoading={uploadState.state === "uploading"}
              type="submit"
              className="mt-4"
            >
              {t("fileUpload.uploadBtn")}
            </Button>
          )}

          <div className="mt-4">
            {uploadState.state === "uploading" && (
              <div>
                <Typography size="body-1">{t("fileUpload.progress", { progress: uploadState.progress })}</Typography>

                <Button onPress={cancelUpload} className="mt-4" variant="secondary">
                  {t("fileUpload.cancelBtn")}
                </Button>
              </div>
            )}

            {uploadState.state === "error" && (
              <Typography size="body-1" className="text-info-error">
                {t("fileUpload.error", { error: uploadState.error })}
              </Typography>
            )}

            {uploadState.state === "uploaded" && (
              <div>
                <Typography size="body-1" className="mb-2 text-info-success">
                  {t("fileUpload.success")}
                </Typography>
                <Link href={uploadState.data.url}>{t("fileUpload.viewFile")}</Link>
              </div>
            )}
          </div>
        </form>

        <div className="flex-[2]">
          <Typography as="h2" size="title-3" className="mb-4">
            {t("fileUpload.debugStateHeading")}
          </Typography>

          <Typography size="body-1" className="whitespace-pre-line">
            {JSON.stringify(
              {
                uploadState,
              },
              null,
              2,
            )}
          </Typography>
        </div>
      </div>
    </div>
  );
};
