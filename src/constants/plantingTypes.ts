export const PlantingType = {
  REGULAR: 0,
  POT_ON: 1,
  TRANSPLANT: 2,
} as const;

export type PlantingTypeValue =
  (typeof PlantingType)[keyof typeof PlantingType];

export const plantingTypeLabels: Record<PlantingTypeValue, string> = {
  [PlantingType.REGULAR]: "Planting",
  [PlantingType.POT_ON]: "Pot-On",
  [PlantingType.TRANSPLANT]: "Transplant",
};
