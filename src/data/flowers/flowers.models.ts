import { z } from "zod";

import { SharedModels } from "@/data/shared/shared.models";

export namespace FlowersModels {
  export const FlowerDtoSchema = z.object({
    id: z.number(),
    name: z.string(),
    latin_name: z.string(),
    sightings: z.number(),
    profile_picture: z.string(),
    favorite: z.boolean(),
  });

  export type FlowerDto = z.infer<typeof FlowerDtoSchema>;

  export const ToFlowerTransform = FlowerDtoSchema.transform((flower) => ({
    id: flower.id,
    name: flower.name,
    latinName: flower.latin_name,
    sightings: flower.sightings,
    profilePictureUrl: flower.profile_picture,
    isFavorite: flower.favorite,
  }));

  export type Flower = z.infer<typeof ToFlowerTransform>;

  export const FlowerListDtoSchema = z.object({
    flowers: z.array(FlowerDtoSchema),
    meta: z.object({
      pagination: SharedModels.PaginationDtoScehma,
    }),
  });

  export type FlowerListDto = z.infer<typeof FlowerListDtoSchema>;

  export const ToCountTransform = FlowerListDtoSchema.transform(({ flowers, meta }) => ({
    count: meta.pagination.total_pages * flowers.length,
  }));

  export const ToFlowerListTransform = FlowerListDtoSchema.transform(({ flowers, meta }) => ({
    flowers: flowers.map((flower) => ToFlowerTransform.parse(flower)),
    meta,
  }));

  export type FlowerList = z.infer<typeof ToFlowerListTransform>;

  export const SightingDtoSchema = z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
    flower: FlowerDtoSchema,
  });

  export type SightingDto = z.infer<typeof SightingDtoSchema>;

  export const SightingListDtoSchema = z.object({
    sightings: z.array(SightingDtoSchema),
    meta: z.object({
      pagination: SharedModels.PaginationDtoScehma,
    }),
  });

  export type SightingListDto = z.infer<typeof SightingListDtoSchema>;

  export const ToSightingCountTransform = SightingListDtoSchema.transform(({ sightings, meta }) => ({
    count: meta.pagination.total_pages * sightings.length,
  }));
}
