import Image from "next/image";
import { Trans, useTranslation } from "react-i18next";

import { TestIds } from "@/../playwright/tests/cucumber/support/selectors";
import HeroImage from "@/assets/images/home/hero.png";
import { Typography } from "@/components/ui/text/Typography/Typography";
import { FlowersQueries } from "@/data/flowers/flowers.queries";

export const Hero = () => {
  const { data } = FlowersQueries.useCount();
  const { t } = useTranslation();

  return (
    <section className="relative flex min-h-80 justify-center text-center">
      <div className="relative z-10 px-5 py-32 text-text-inverted-tertiary">
        <Typography
          size="headline-1"
          as="h1"
          className="mb-4"
          variant="prominent-1"
          data-testid={TestIds.mainPage.titleMainPage}
        >
          {t("home.hero.heading")}
        </Typography>
        {data && (
          <Typography size="body-1" className="mb-11" data-testid={TestIds.mainPage.subtitleMainPage}>
            <Trans
              t={t}
              i18nKey="home.hero.subheading"
              count={data.count}
              components={[<Typography size="body-1" as="span" variant="prominent-1" />]}
            />
          </Typography>
        )}
      </div>

      <Image src={HeroImage} alt="" fill className="z--10 object-cover" />
    </section>
  );
};
