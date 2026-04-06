import { desc } from "drizzle-orm";
import { db } from "../db/client";
import * as schema from "../db/schema";

export function getNextPlantingRecordId(): number {
  const last = db
    .select({ plantingRecordId: schema.plantingRecords.plantingRecordId })
    .from(schema.plantingRecords)
    .orderBy(desc(schema.plantingRecords.plantingRecordId))
    .limit(1)
    .get();
  return last ? last.plantingRecordId + 1 : 1;
}

export function getNextHarvestRecordId(): number {
  const last = db
    .select({ harvestRecordId: schema.harvestRecords.harvestRecordId })
    .from(schema.harvestRecords)
    .orderBy(desc(schema.harvestRecords.harvestRecordId))
    .limit(1)
    .get();
  return last ? last.harvestRecordId + 1 : 1;
}

export function getNextInputRecordId(): number {
  const last = db
    .select({ inputRecordId: schema.inputRecords.inputRecordId })
    .from(schema.inputRecords)
    .orderBy(desc(schema.inputRecords.inputRecordId))
    .limit(1)
    .get();
  return last ? last.inputRecordId + 1 : 1;
}

export function getNextSalesRecordId(): number {
  const last = db
    .select({ salesRecordId: schema.salesRecords.salesRecordId })
    .from(schema.salesRecords)
    .orderBy(desc(schema.salesRecords.salesRecordId))
    .limit(1)
    .get();
  return last ? last.salesRecordId + 1 : 1;
}

export function getNextMiscRecordId(): number {
  const last = db
    .select({ miscRecordId: schema.miscRecords.miscRecordId })
    .from(schema.miscRecords)
    .orderBy(desc(schema.miscRecords.miscRecordId))
    .limit(1)
    .get();
  return last ? last.miscRecordId + 1 : 1;
}

export function getNextFieldRecordId(): number {
  const last = db
    .select({ fieldRecordId: schema.fieldRecords.fieldRecordId })
    .from(schema.fieldRecords)
    .orderBy(desc(schema.fieldRecords.fieldRecordId))
    .limit(1)
    .get();
  return last ? last.fieldRecordId + 1 : 1;
}
