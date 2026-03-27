import { like, or } from "drizzle-orm";
import { db } from "../db/client";
import * as schema from "../db/schema";
import type { Crop, PlantingRecord, Field } from "../types";

export interface SearchResults {
  crops: Crop[];
  plantingRecords: PlantingRecord[];
  fields: Field[];
}

export function searchAll(query: string): SearchResults {
  if (!query.trim()) {
    return { crops: [], plantingRecords: [], fields: [] };
  }

  const pattern = `%${query}%`;

  const crops = db
    .select()
    .from(schema.crops)
    .where(like(schema.crops.cropName, pattern))
    .all();

  const plantingRecords = db
    .select()
    .from(schema.plantingRecords)
    .where(
      or(
        like(schema.plantingRecords.cultivarName, pattern),
        like(schema.plantingRecords.location, pattern),
        like(schema.plantingRecords.notes, pattern),
        like(schema.plantingRecords.cropName, pattern)
      )
    )
    .limit(20)
    .all();

  const fields = db
    .select()
    .from(schema.fields)
    .where(
      or(
        like(schema.fields.fieldName, pattern),
        like(schema.fields.fieldDescription, pattern)
      )
    )
    .all();

  return { crops, plantingRecords, fields };
}
