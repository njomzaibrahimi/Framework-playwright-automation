import { useTranslation } from "react-i18next";

import { ThinPageWrapper } from "@/components/shared/layout/ThinPageWrapper";
import { Button } from "@/components/ui/buttons/Button/Button";
import { Typography } from "@/components/ui/text/Typography/Typography";
import { RouteConfig } from "@/config/route.config";

export const NotFound = () => {
  const { t } = useTranslation();

  return (
    <ThinPageWrapper>
      <main className="flex flex-col items-center justify-center gap-2 p-8 text-center">
        <Typography size="title-1" variant="prominent-1" as="h2">
          {t("shared.notFound.heading")}
        </Typography>
        <Typography size="body-2" className="text-center text-info-error">
          {t("shared.notFound.subheading")}
        </Typography>
        <Button link={{ href: RouteConfig.home }}>{t("shared.notFound.homeBtn")}</Button>
      </main>
    </ThinPageWrapper>
  );
};
