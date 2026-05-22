import Image from "next/image";
import { useTranslation } from "react-i18next";

import { TestIds } from "@/../playwright/tests/cucumber/support/selectors";
import { Typography } from "@/components/ui/text/Typography/Typography";
import { FlowersModels } from "@/data/flowers/flowers.models";

interface IProps {
  flower: FlowersModels.Flower;
}

export const FlowerListItem = ({ flower }: IProps) => {
  const { t } = useTranslation();

  return (
    <article className="rounded relative flex h-80 flex-col items-center justify-end overflow-hidden">
      <Image src={flower.profilePictureUrl} alt="" fill className="z--10 object-cover" />
      <div
        className="absolute inset-0 z-0 bg-gradient-to-t from-elevation-outline-2 to-transparent"
        data-testid={TestIds.mainPage.flowerTile}
      />

      <div className="relative p-5 text-center text-text-inverted-primary">
        <Typography as="h3" size="title-2" className="mb-2" data-testid={TestIds.mainPage.flowerName}>
          {flower.name}
        </Typography>
        <Typography size="body-2" variant="default-italic" data-testid={TestIds.mainPage.flowerLatinName}>
          {flower.latinName}
        </Typography>

        <div className="mt-5 px-4 py-2">
          <Typography size="body-1" data-testid={TestIds.mainPage.flowerSightings}>
            {t("flower.sightings", {
              count: flower.sightings,
            })}
          </Typography>
        </div>
      </div>
    </article>
  );
};
