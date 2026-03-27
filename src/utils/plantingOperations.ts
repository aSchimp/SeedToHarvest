import { eq, and } from "drizzle-orm";
import { db } from "../db/client";
import * as schema from "../db/schema";
import type { PlantingRecord } from "../types";

/**
 * Get the planting history chain by walking up the parent chain.
 * Returns records from oldest ancestor to the given record.
 */
export function getPlantingHistory(
  plantingRecordId: number
): PlantingRecord[] {
  const records: PlantingRecord[] = [];
  let current = db
    .select()
    .from(schema.plantingRecords)
    .where(eq(schema.plantingRecords.plantingRecordId, plantingRecordId))
    .get();

  while (current) {
    records.push(current);
    if (current.parentRecordId <= -1) break;
    current = db
      .select()
      .from(schema.plantingRecords)
      .where(
        eq(schema.plantingRecords.plantingRecordId, current.parentRecordId)
      )
      .get();
  }

  return records.reverse();
}

/**
 * Update cultivar name on a record and all its descendants.
 */
export function updateCultivarNameWithChildren(
  newName: string,
  plantingRecordId: number
): void {
  // Find the top-level ancestor
  let topRecord = db
    .select()
    .from(schema.plantingRecords)
    .where(eq(schema.plantingRecords.plantingRecordId, plantingRecordId))
    .get();

  if (!topRecord) return;

  while (topRecord.parentRecordId > -1) {
    const parent = db
      .select()
      .from(schema.plantingRecords)
      .where(
        eq(schema.plantingRecords.plantingRecordId, topRecord.parentRecordId)
      )
      .get();
    if (!parent) break;
    topRecord = parent;
  }

  // Recursively update from top
  updateCultivarRecursive(newName, topRecord.plantingRecordId);
}

function updateCultivarRecursive(
  newName: string,
  plantingRecordId: number
): void {
  db.update(schema.plantingRecords)
    .set({ cultivarName: newName })
    .where(eq(schema.plantingRecords.plantingRecordId, plantingRecordId))
    .run();

  const children = db
    .select()
    .from(schema.plantingRecords)
    .where(eq(schema.plantingRecords.parentRecordId, plantingRecordId))
    .all();

  for (const child of children) {
    updateCultivarRecursive(newName, child.plantingRecordId);
  }
}

/**
 * Delete a planting record and all its children + associated records.
 */
export function deletePlantingRecordCascade(
  plantingRecordId: number
): void {
  const record = db
    .select()
    .from(schema.plantingRecords)
    .where(eq(schema.plantingRecords.plantingRecordId, plantingRecordId))
    .get();

  if (!record) return;

  // Delete children first
  const children = db
    .select()
    .from(schema.plantingRecords)
    .where(eq(schema.plantingRecords.parentRecordId, plantingRecordId))
    .all();

  for (const child of children) {
    deletePlantingRecordCascade(child.plantingRecordId);
  }

  // If no remaining siblings, reactivate parent
  if (record.parentRecordId > -1) {
    const siblingCount = db
      .select()
      .from(schema.plantingRecords)
      .where(
        eq(schema.plantingRecords.parentRecordId, record.parentRecordId)
      )
      .all().length;

    if (siblingCount < 2) {
      db.update(schema.plantingRecords)
        .set({ isActiveRecord: 1 })
        .where(
          eq(
            schema.plantingRecords.plantingRecordId,
            record.parentRecordId
          )
        )
        .run();
    }
  }

  // Delete associated records
  deleteAssociatedRecords(plantingRecordId);

  // Delete the record itself
  db.delete(schema.plantingRecords)
    .where(eq(schema.plantingRecords.plantingRecordId, plantingRecordId))
    .run();
}

function deleteAssociatedRecords(plantingRecordId: number): void {
  db.delete(schema.harvestRecords)
    .where(eq(schema.harvestRecords.plantingRecordId, plantingRecordId))
    .run();
  db.delete(schema.inputRecords)
    .where(eq(schema.inputRecords.plantingRecordId, plantingRecordId))
    .run();
  db.delete(schema.salesRecords)
    .where(eq(schema.salesRecords.plantingRecordId, plantingRecordId))
    .run();
  db.delete(schema.miscRecords)
    .where(eq(schema.miscRecords.plantingRecordId, plantingRecordId))
    .run();
}
