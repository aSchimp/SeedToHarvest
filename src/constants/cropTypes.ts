export const CropType = {
  ANNUAL: 0,
  BIENNIAL: 1,
  PERENNIAL: 2,
} as const;

export type CropTypeValue = (typeof CropType)[keyof typeof CropType];

export const cropTypeLabels: Record<CropTypeValue, string> = {
  [CropType.ANNUAL]: "Annual",
  [CropType.BIENNIAL]: "Biennial",
  [CropType.PERENNIAL]: "Perennial",
};
