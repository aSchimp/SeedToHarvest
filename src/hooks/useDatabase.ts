import { useState, useEffect, useCallback } from "react";
import { eq, and, or, like, gt, desc, asc, count, sql } from "drizzle-orm";
import { db } from "../db/client";
import * as schema from "../db/schema";
import { CropType } from "../constants/cropTypes";
import type {
  Crop,
  PlantingRecord,
  HarvestRecord,
  InputRecord,
  SalesRecord,
  MiscRecord,
  FieldRecord,
  AppSettings,
  AmountUnit,
  Field,
  GrowingSeason,
} from "../types";

export function useAppSettings() {
  const [settings, setSettings] = useState<AppSettings | null>(null);

  const refresh = useCallback(() => {
    const row = db.select().from(schema.appSettings).get();
    setSettings(row ?? null);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const updateSettings = useCallback(
    (updates: Partial<AppSettings>) => {
      if (!settings) return;
      db.update(schema.appSettings)
        .set(updates)
        .where(eq(schema.appSettings.id, settings.id))
        .run();
      refresh();
    },
    [settings, refresh]
  );

  return { settings, updateSettings, refresh };
}

export function useCrops() {
  const [crops, setCrops] = useState<Crop[]>([]);

  const refresh = useCallback(() => {
    const rows = db
      .select()
      .from(schema.crops)
      .orderBy(asc(schema.crops.cropName))
      .all();
    setCrops(rows);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { crops, refresh };
}

export function usePlantingRecords(cropName: string, year: number, cropType: number) {
  const [records, setRecords] = useState<PlantingRecord[]>([]);

  const refresh = useCallback(() => {
    let rows: PlantingRecord[] = [];

    if (cropType === CropType.ANNUAL) {
      rows = db
        .select()
        .from(schema.plantingRecords)
        .where(
          and(
            eq(schema.plantingRecords.cropName, cropName),
            eq(schema.plantingRecords.year, year),
            eq(schema.plantingRecords.isActiveRecord, 1)
          )
        )
        .orderBy(
          asc(schema.plantingRecords.cultivarName),
          asc(schema.plantingRecords.plantingDate)
        )
        .all();
    } else if (cropType === CropType.BIENNIAL) {
      rows = db
        .select()
        .from(schema.plantingRecords)
        .where(
          and(
            eq(schema.plantingRecords.cropName, cropName),
            or(
              eq(schema.plantingRecords.year, year),
              eq(schema.plantingRecords.year, year - 1)
            ),
            eq(schema.plantingRecords.isActiveRecord, 1)
          )
        )
        .orderBy(
          asc(schema.plantingRecords.cultivarName),
          asc(schema.plantingRecords.plantingDate)
        )
        .all();
    } else if (cropType === CropType.PERENNIAL) {
      rows = db
        .select()
        .from(schema.plantingRecords)
        .where(
          and(
            eq(schema.plantingRecords.cropName, cropName),
            gt(schema.plantingRecords.perennialClosingYear, year),
            eq(schema.plantingRecords.isActiveRecord, 1)
          )
        )
        .orderBy(
          asc(schema.plantingRecords.cultivarName),
          asc(schema.plantingRecords.plantingDate)
        )
        .all();
    }

    setRecords(rows);
  }, [cropName, year, cropType]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { records, refresh };
}

export function useHarvestRecords(plantingRecordId: number) {
  const [records, setRecords] = useState<HarvestRecord[]>([]);

  const refresh = useCallback(() => {
    const rows = db
      .select()
      .from(schema.harvestRecords)
      .where(eq(schema.harvestRecords.plantingRecordId, plantingRecordId))
      .orderBy(asc(schema.harvestRecords.harvestDate))
      .all();
    setRecords(rows);
  }, [plantingRecordId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { records, refresh };
}

export function useInputRecords(plantingRecordId: number) {
  const [records, setRecords] = useState<InputRecord[]>([]);

  const refresh = useCallback(() => {
    const rows = db
      .select()
      .from(schema.inputRecords)
      .where(eq(schema.inputRecords.plantingRecordId, plantingRecordId))
      .orderBy(asc(schema.inputRecords.inputDate))
      .all();
    setRecords(rows);
  }, [plantingRecordId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { records, refresh };
}

export function useSalesRecords(plantingRecordId: number) {
  const [records, setRecords] = useState<SalesRecord[]>([]);

  const refresh = useCallback(() => {
    const rows = db
      .select()
      .from(schema.salesRecords)
      .where(eq(schema.salesRecords.plantingRecordId, plantingRecordId))
      .orderBy(asc(schema.salesRecords.date))
      .all();
    setRecords(rows);
  }, [plantingRecordId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { records, refresh };
}

export function useMiscRecords(plantingRecordId: number) {
  const [records, setRecords] = useState<MiscRecord[]>([]);

  const refresh = useCallback(() => {
    const rows = db
      .select()
      .from(schema.miscRecords)
      .where(eq(schema.miscRecords.plantingRecordId, plantingRecordId))
      .orderBy(asc(schema.miscRecords.date))
      .all();
    setRecords(rows);
  }, [plantingRecordId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { records, refresh };
}

export function useFields() {
  const [fieldsList, setFields] = useState<Field[]>([]);

  const refresh = useCallback(() => {
    const rows = db
      .select()
      .from(schema.fields)
      .orderBy(asc(schema.fields.fieldName))
      .all();
    setFields(rows);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { fields: fieldsList, refresh };
}

export function useFieldRecords(fieldName: string, year: number) {
  const [records, setRecords] = useState<FieldRecord[]>([]);

  const refresh = useCallback(() => {
    const rows = db
      .select()
      .from(schema.fieldRecords)
      .where(
        and(
          eq(schema.fieldRecords.fieldName, fieldName),
          eq(schema.fieldRecords.year, year)
        )
      )
      .orderBy(asc(schema.fieldRecords.date))
      .all();
    setRecords(rows);
  }, [fieldName, year]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { records, refresh };
}

export function useGrowingSeasons() {
  const [seasons, setSeasons] = useState<GrowingSeason[]>([]);

  const refresh = useCallback(() => {
    const rows = db
      .select()
      .from(schema.growingSeasons)
      .orderBy(desc(schema.growingSeasons.year))
      .all();
    setSeasons(rows);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { seasons, refresh };
}

export function useAmountUnits() {
  const [units, setUnits] = useState<AmountUnit[]>([]);

  const refresh = useCallback(() => {
    const rows = db
      .select()
      .from(schema.amountUnits)
      .orderBy(asc(schema.amountUnits.unitName))
      .all();
    setUnits(rows);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { units, refresh };
}

export function useDashboardStats(year: number) {
  const [stats, setStats] = useState({
    totalPlantings: 0,
    totalHarvests: 0,
    totalRevenue: 0,
  });

  const refresh = useCallback(() => {
    const plantingCount = db
      .select({ value: count() })
      .from(schema.plantingRecords)
      .where(
        and(
          eq(schema.plantingRecords.year, year),
          eq(schema.plantingRecords.isActiveRecord, 1)
        )
      )
      .get();

    const harvestCount = db
      .select({ value: count() })
      .from(schema.harvestRecords)
      .all();

    const revenueResult = db
      .select({ total: sql<number>`COALESCE(SUM(price), 0)` })
      .from(schema.salesRecords)
      .get();

    setStats({
      totalPlantings: plantingCount?.value ?? 0,
      totalHarvests: harvestCount?.[0]?.value ?? 0,
      totalRevenue: revenueResult?.total ?? 0,
    });
  }, [year]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { stats, refresh };
}
