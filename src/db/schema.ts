import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

export const crops = sqliteTable("crops", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  cropName: text("crop_name").notNull().unique(),
  cropType: integer("crop_type").notNull().default(0),
  defaultAmountUnit: text("default_amount_unit").default(""),
});

export const fields = sqliteTable("fields", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fieldName: text("field_name").notNull().unique(),
  fieldDescription: text("field_description").default(""),
  sections: text("sections").default(""),
});

export const growingSeasons = sqliteTable("growing_seasons", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  year: integer("year").notNull().unique(),
});

export const plantingRecords = sqliteTable("planting_records", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  plantingRecordId: integer("planting_record_id").notNull().unique(),
  parentRecordId: integer("parent_record_id").notNull().default(-1),
  plantingType: integer("planting_type").notNull().default(0),
  isActiveRecord: integer("is_active_record").notNull().default(1),
  cropName: text("crop_name").notNull(),
  year: integer("year").notNull(),
  perennialClosingYear: integer("perennial_closing_year")
    .notNull()
    .default(9999),
  cultivarName: text("cultivar_name").default(""),
  plantingDate: text("planting_date").notNull(),
  location: text("location").default(""),
  amount: text("amount").default(""),
  notes: text("notes").default(""),
  photoUri: text("photo_uri"),
});

export const harvestRecords = sqliteTable("harvest_records", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  harvestRecordId: integer("harvest_record_id").notNull().unique(),
  plantingRecordId: integer("planting_record_id").notNull(),
  harvestDate: text("harvest_date").notNull(),
  harvestAmount: text("harvest_amount").default(""),
  harvestAmountUnit: text("harvest_amount_unit").default(""),
  notes: text("notes").default(""),
  photoUri: text("photo_uri"),
});

export const inputRecords = sqliteTable("input_records", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  inputRecordId: integer("input_record_id").notNull().unique(),
  plantingRecordId: integer("planting_record_id").notNull(),
  inputDescription: text("input_description").default(""),
  quantity: text("quantity").default(""),
  inputDate: text("input_date").notNull(),
  notes: text("notes").default(""),
});

export const salesRecords = sqliteTable("sales_records", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  salesRecordId: integer("sales_record_id").notNull().unique(),
  plantingRecordId: integer("planting_record_id").notNull(),
  date: text("date").notNull(),
  amount: text("amount").default(""),
  amountUnit: text("amount_unit").default(""),
  price: real("price").default(0),
  buyer: text("buyer").default(""),
  notes: text("notes").default(""),
});

export const miscRecords = sqliteTable("misc_records", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  miscRecordId: integer("misc_record_id").notNull().unique(),
  plantingRecordId: integer("planting_record_id").notNull(),
  date: text("date").notNull(),
  description: text("description").default(""),
});

export const fieldRecords = sqliteTable("field_records", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fieldRecordId: integer("field_record_id").notNull().unique(),
  fieldName: text("field_name").notNull(),
  section: text("section").default(""),
  date: text("date").notNull(),
  year: integer("year").notNull(),
  description: text("description").default(""),
  photoUri: text("photo_uri"),
});

export const amountUnits = sqliteTable("amount_units", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  unitName: text("unit_name").notNull().unique(),
  unitNamePlural: text("unit_name_plural").notNull(),
});

export const appSettings = sqliteTable("app_settings", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  selectedSeasonYear: integer("selected_season_year").notNull(),
  farmName: text("farm_name").default(""),
  farmOwner: text("farm_owner").default(""),
  farmAddress1: text("farm_address_1").default(""),
  farmAddress2: text("farm_address_2").default(""),
  farmCity: text("farm_city").default(""),
  farmState: text("farm_state").default(""),
  farmZipCode: text("farm_zip_code").default(""),
  farmRecordManager: text("farm_record_manager").default(""),
  farmEmail: text("farm_email").default(""),
  farmPhone: text("farm_phone").default(""),
  farmWebsite: text("farm_website").default(""),
  reportIncludeFarmInfo: integer("report_include_farm_info")
    .notNull()
    .default(0),
  autoBackupEnabled: integer("auto_backup_enabled").notNull().default(0),
  darkMode: integer("dark_mode").notNull().default(0),
});
