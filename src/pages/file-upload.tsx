import { useTranslation } from "react-i18next";

import { FileUpload } from "@/components/fileUpload/FileUpload";
import { AppHead } from "@/components/shared/head/AppHead";
import { ThinPageWrapper } from "@/components/shared/layout/ThinPageWrapper";
import { AuthGuard } from "@/data/auth/AuthGuard";

export default function FileUploadPage() {
  const { t } = useTranslation();

  return (
    <>
      <AppHead title={t("fileUpload.head.title")} description={t("fileUpload.head.description")} />
      <AuthGuard type="private">
        <ThinPageWrapper>
          <FileUpload />
        </ThinPageWrapper>
      </AuthGuard>
    </>
  );
}
