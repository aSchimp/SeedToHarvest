import { drizzle } from "drizzle-orm/expo-sqlite";
import { openDatabaseSync } from "expo-sqlite";
import * as schema from "./schema";

const DATABASE_NAME = "seedtoharvest.db";

const expoDb = openDatabaseSync(DATABASE_NAME);

export const db = drizzle(expoDb, { schema });

export async function initializeDatabase(): Promise<void> {
  expoDb.execSync(`
    CREATE TABLE IF NOT EXISTS crops (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      crop_name TEXT NOT NULL UNIQUE,
      crop_type INTEGER NOT NULL DEFAULT 0,
      default_amount_unit TEXT DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS fields (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      field_name TEXT NOT NULL UNIQUE,
      field_description TEXT DEFAULT '',
      sections TEXT DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS growing_seasons (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      year INTEGER NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS planting_records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      planting_record_id INTEGER NOT NULL UNIQUE,
      parent_record_id INTEGER NOT NULL DEFAULT -1,
      planting_type INTEGER NOT NULL DEFAULT 0,
      is_active_record INTEGER NOT NULL DEFAULT 1,
      crop_name TEXT NOT NULL,
      year INTEGER NOT NULL,
      perennial_closing_year INTEGER NOT NULL DEFAULT 9999,
      cultivar_name TEXT DEFAULT '',
      planting_date TEXT NOT NULL,
      location TEXT DEFAULT '',
      amount TEXT DEFAULT '',
      notes TEXT DEFAULT '',
      photo_uri TEXT
    );

    CREATE TABLE IF NOT EXISTS harvest_records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      harvest_record_id INTEGER NOT NULL UNIQUE,
      planting_record_id INTEGER NOT NULL,
      harvest_date TEXT NOT NULL,
      harvest_amount TEXT DEFAULT '',
      harvest_amount_unit TEXT DEFAULT '',
      notes TEXT DEFAULT '',
      photo_uri TEXT
    );

    CREATE TABLE IF NOT EXISTS input_records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      input_record_id INTEGER NOT NULL UNIQUE,
      planting_record_id INTEGER NOT NULL,
      input_description TEXT DEFAULT '',
      quantity TEXT DEFAULT '',
      input_date TEXT NOT NULL,
      notes TEXT DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS sales_records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sales_record_id INTEGER NOT NULL UNIQUE,
      planting_record_id INTEGER NOT NULL,
      date TEXT NOT NULL,
      amount TEXT DEFAULT '',
      amount_unit TEXT DEFAULT '',
      price REAL DEFAULT 0,
      buyer TEXT DEFAULT '',
      notes TEXT DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS misc_records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      misc_record_id INTEGER NOT NULL UNIQUE,
      planting_record_id INTEGER NOT NULL,
      date TEXT NOT NULL,
      description TEXT DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS field_records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      field_record_id INTEGER NOT NULL UNIQUE,
      field_name TEXT NOT NULL,
      section TEXT DEFAULT '',
      date TEXT NOT NULL,
      year INTEGER NOT NULL,
      description TEXT DEFAULT '',
      photo_uri TEXT
    );

    CREATE TABLE IF NOT EXISTS amount_units (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      unit_name TEXT NOT NULL UNIQUE,
      unit_name_plural TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS app_settings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      selected_season_year INTEGER NOT NULL,
      farm_name TEXT DEFAULT '',
      farm_owner TEXT DEFAULT '',
      farm_address_1 TEXT DEFAULT '',
      farm_address_2 TEXT DEFAULT '',
      farm_city TEXT DEFAULT '',
      farm_state TEXT DEFAULT '',
      farm_zip_code TEXT DEFAULT '',
      farm_record_manager TEXT DEFAULT '',
      farm_email TEXT DEFAULT '',
      farm_phone TEXT DEFAULT '',
      farm_website TEXT DEFAULT '',
      report_include_farm_info INTEGER NOT NULL DEFAULT 0,
      auto_backup_enabled INTEGER NOT NULL DEFAULT 0,
      dark_mode INTEGER NOT NULL DEFAULT 0
    );
  `);
}
