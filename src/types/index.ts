import type { InferSelectModel, InferInsertModel } from "drizzle-orm";
import type * as schema from "../db/schema";

export type Crop = InferSelectModel<typeof schema.crops>;
export type NewCrop = InferInsertModel<typeof schema.crops>;

export type Field = InferSelectModel<typeof schema.fields>;
export type NewField = InferInsertModel<typeof schema.fields>;

export type GrowingSeason = InferSelectModel<typeof schema.growingSeasons>;

export type PlantingRecord = InferSelectModel<typeof schema.plantingRecords>;
export type NewPlantingRecord = InferInsertModel<typeof schema.plantingRecords>;

export type HarvestRecord = InferSelectModel<typeof schema.harvestRecords>;
export type NewHarvestRecord = InferInsertModel<typeof schema.harvestRecords>;

export type InputRecord = InferSelectModel<typeof schema.inputRecords>;
export type NewInputRecord = InferInsertModel<typeof schema.inputRecords>;

export type SalesRecord = InferSelectModel<typeof schema.salesRecords>;
export type NewSalesRecord = InferInsertModel<typeof schema.salesRecords>;

export type MiscRecord = InferSelectModel<typeof schema.miscRecords>;
export type NewMiscRecord = InferInsertModel<typeof schema.miscRecords>;

export type FieldRecord = InferSelectModel<typeof schema.fieldRecords>;
export type NewFieldRecord = InferInsertModel<typeof schema.fieldRecords>;

export type AmountUnit = InferSelectModel<typeof schema.amountUnits>;
export type NewAmountUnit = InferInsertModel<typeof schema.amountUnits>;

export type AppSettings = InferSelectModel<typeof schema.appSettings>;
