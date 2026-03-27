import {
  documentDirectory,
  getInfoAsync,
  makeDirectoryAsync,
  readAsStringAsync,
  writeAsStringAsync,
  readDirectoryAsync,
  deleteAsync,
} from "expo-file-system/legacy";
import { db } from "../db/client";
import * as schema from "../db/schema";
import { createBackup } from "./backup";

const BACKUP_DIR = `${documentDirectory}auto-backups/`;
const MAX_BACKUPS = 5;

export async function performAutoBackup(): Promise<string | null> {
  const settings = db.select().from(schema.appSettings).get();
  if (!settings || !settings.autoBackupEnabled) {
    return null;
  }

  // Ensure backup directory exists
  const dirInfo = await getInfoAsync(BACKUP_DIR);
  if (!dirInfo.exists) {
    await makeDirectoryAsync(BACKUP_DIR, { intermediates: true });
  }

  // Create backup
  const sourcePath = await createBackup();
  const fileName = `auto-backup-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
  const destPath = `${BACKUP_DIR}${fileName}`;

  const content = await readAsStringAsync(sourcePath);
  await writeAsStringAsync(destPath, content);

  // Rotate old backups
  await rotateBackups();

  return destPath;
}

async function rotateBackups(): Promise<void> {
  const files = await readDirectoryAsync(BACKUP_DIR);
  const backupFiles = files
    .filter((f) => f.startsWith("auto-backup-"))
    .sort()
    .reverse();

  // Delete excess backups
  for (let i = MAX_BACKUPS; i < backupFiles.length; i++) {
    await deleteAsync(`${BACKUP_DIR}${backupFiles[i]}`, {
      idempotent: true,
    });
  }
}
