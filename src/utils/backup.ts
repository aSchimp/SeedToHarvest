import { documentDirectory, writeAsStringAsync, readAsStringAsync } from "expo-file-system/legacy";
import * as Sharing from "expo-sharing";
import * as DocumentPicker from "expo-document-picker";
import { db } from "../db/client";
import * as schema from "../db/schema";

interface BackupData {
  version: 2;
  exportDate: string;
  crops: unknown[];
  fields: unknown[];
  growingSeasons: unknown[];
  plantingRecords: unknown[];
  harvestRecords: unknown[];
  inputRecords: unknown[];
  salesRecords: unknown[];
  miscRecords: unknown[];
  fieldRecords: unknown[];
  amountUnits: unknown[];
  appSettings: unknown;
}

export async function createBackup(): Promise<string> {
  const data: BackupData = {
    version: 2,
    exportDate: new Date().toISOString(),
    crops: db.select().from(schema.crops).all(),
    fields: db.select().from(schema.fields).all(),
    growingSeasons: db.select().from(schema.growingSeasons).all(),
    plantingRecords: db.select().from(schema.plantingRecords).all(),
    harvestRecords: db.select().from(schema.harvestRecords).all(),
    inputRecords: db.select().from(schema.inputRecords).all(),
    salesRecords: db.select().from(schema.salesRecords).all(),
    miscRecords: db.select().from(schema.miscRecords).all(),
    fieldRecords: db.select().from(schema.fieldRecords).all(),
    amountUnits: db.select().from(schema.amountUnits).all(),
    appSettings: db.select().from(schema.appSettings).get(),
  };

  const json = JSON.stringify(data, null, 2);
  const fileName = `seedtoharvest-backup-${new Date().toISOString().split("T")[0]}.json`;
  const filePath = `${documentDirectory}${fileName}`;

  await writeAsStringAsync(filePath, json);
  return filePath;
}

export async function shareBackup(): Promise<void> {
  const filePath = await createBackup();
  await Sharing.shareAsync(filePath, {
    mimeType: "application/json",
    dialogTitle: "Share Seed to Harvest Backup",
  });
}

export async function pickAndRestoreBackup(): Promise<boolean> {
  const result = await DocumentPicker.getDocumentAsync({
    type: "application/json",
  });

  if (result.canceled || !result.assets?.[0]) {
    return false;
  }

  const fileUri = result.assets[0].uri;
  const content = await readAsStringAsync(fileUri);
  const data = JSON.parse(content) as BackupData;

  return restoreFromData(data);
}

export function restoreFromData(data: BackupData): boolean {
  // Clear all existing data
  db.delete(schema.harvestRecords).run();
  db.delete(schema.inputRecords).run();
  db.delete(schema.salesRecords).run();
  db.delete(schema.miscRecords).run();
  db.delete(schema.fieldRecords).run();
  db.delete(schema.plantingRecords).run();
  db.delete(schema.crops).run();
  db.delete(schema.fields).run();
  db.delete(schema.growingSeasons).run();
  db.delete(schema.amountUnits).run();
  db.delete(schema.appSettings).run();

  // Restore data
  for (const row of data.crops ?? []) {
    db.insert(schema.crops).values(row as any).run();
  }
  for (const row of data.fields ?? []) {
    db.insert(schema.fields).values(row as any).run();
  }
  for (const row of data.growingSeasons ?? []) {
    db.insert(schema.growingSeasons).values(row as any).run();
  }
  for (const row of data.plantingRecords ?? []) {
    db.insert(schema.plantingRecords).values(row as any).run();
  }
  for (const row of data.harvestRecords ?? []) {
    db.insert(schema.harvestRecords).values(row as any).run();
  }
  for (const row of data.inputRecords ?? []) {
    db.insert(schema.inputRecords).values(row as any).run();
  }
  for (const row of data.salesRecords ?? []) {
    db.insert(schema.salesRecords).values(row as any).run();
  }
  for (const row of data.miscRecords ?? []) {
    db.insert(schema.miscRecords).values(row as any).run();
  }
  for (const row of data.fieldRecords ?? []) {
    db.insert(schema.fieldRecords).values(row as any).run();
  }
  for (const row of data.amountUnits ?? []) {
    db.insert(schema.amountUnits).values(row as any).run();
  }
  if (data.appSettings) {
    db.insert(schema.appSettings).values(data.appSettings as any).run();
  }

  return true;
}
