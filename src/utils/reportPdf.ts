import { eq, and, or, gt, asc } from "drizzle-orm";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import { db } from "../db/client";
import * as schema from "../db/schema";
import { CropType } from "../constants/cropTypes";
import { formatDate } from "./dates";

interface ReportOptions {
  cropReportType: "none" | "allCrop" | "cropReport";
  fieldReportType: "none" | "allField" | "fieldReport";
  cropName?: string;
  fieldName?: string;
  includeFarmInfo: boolean;
  generateSummary: boolean;
  year: number;
}

export async function generateReportHtml(options: ReportOptions): Promise<string> {
  const settings = db.select().from(schema.appSettings).get();
  let html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: -apple-system, sans-serif; padding: 20px; color: #111; font-size: 14px; }
        h1 { color: #2D5016; border-bottom: 2px solid #2D5016; padding-bottom: 8px; }
        h2 { color: #2D5016; margin-top: 24px; }
        h3 { margin-top: 16px; }
        table { width: 100%; border-collapse: collapse; margin: 8px 0 16px 0; }
        th, td { border: 1px solid #ddd; padding: 6px 8px; text-align: left; }
        th { background-color: #f0fdf4; font-weight: 600; }
        .farm-info { background: #f9fafb; padding: 12px; border-radius: 8px; margin-bottom: 16px; }
        .summary { background: #f0fdf4; padding: 12px; border-radius: 8px; margin: 16px 0; }
      </style>
    </head>
    <body>
      <h1>Seed to Harvest - ${options.year} Report</h1>
  `;

  // Farm Info
  if (options.includeFarmInfo && settings) {
    html += `<div class="farm-info">`;
    if (settings.farmName) html += `<strong>${settings.farmName}</strong><br>`;
    if (settings.farmOwner) html += `${settings.farmOwner}<br>`;
    if (settings.farmAddress1) html += `${settings.farmAddress1}<br>`;
    if (settings.farmAddress2) html += `${settings.farmAddress2}<br>`;
    const cityLine = [settings.farmCity, settings.farmState, settings.farmZipCode].filter(Boolean).join(", ");
    if (cityLine) html += `${cityLine}<br>`;
    if (settings.farmPhone) html += `Phone: ${settings.farmPhone}<br>`;
    if (settings.farmEmail) html += `Email: ${settings.farmEmail}<br>`;
    html += `</div>`;
  }

  // Crop Reports
  if (options.cropReportType !== "none") {
    const cropNames: string[] = [];
    if (options.cropReportType === "allCrop") {
      const allCrops = db.select().from(schema.crops).orderBy(asc(schema.crops.cropName)).all();
      cropNames.push(...allCrops.map((c) => c.cropName));
    } else if (options.cropName) {
      cropNames.push(options.cropName);
    }

    for (const cropName of cropNames) {
      const crop = db.select().from(schema.crops).where(eq(schema.crops.cropName, cropName)).get();
      if (!crop) continue;

      const plantings = getPlantingsForReport(cropName, crop.cropType, options.year);
      if (plantings.length === 0) continue;

      html += `<h2>${cropName}</h2>`;

      for (const p of plantings) {
        html += `<h3>${p.cultivarName || "No cultivar"}</h3>`;
        html += `<p>Planted: ${formatDate(p.plantingDate)} | Location: ${p.location || "-"} | Amount: ${p.amount || "-"}</p>`;

        // Harvests
        const harvests = db.select().from(schema.harvestRecords).where(eq(schema.harvestRecords.plantingRecordId, p.plantingRecordId)).orderBy(asc(schema.harvestRecords.harvestDate)).all();
        if (harvests.length > 0) {
          html += `<table><tr><th>Date</th><th>Amount</th><th>Unit</th><th>Notes</th></tr>`;
          for (const h of harvests) {
            html += `<tr><td>${formatDate(h.harvestDate)}</td><td>${h.harvestAmount || ""}</td><td>${h.harvestAmountUnit || ""}</td><td>${h.notes || ""}</td></tr>`;
          }
          html += `</table>`;
        }

        // Inputs
        const inputs = db.select().from(schema.inputRecords).where(eq(schema.inputRecords.plantingRecordId, p.plantingRecordId)).orderBy(asc(schema.inputRecords.inputDate)).all();
        if (inputs.length > 0) {
          html += `<table><tr><th>Date</th><th>Input</th><th>Quantity</th><th>Notes</th></tr>`;
          for (const i of inputs) {
            html += `<tr><td>${formatDate(i.inputDate)}</td><td>${i.inputDescription || ""}</td><td>${i.quantity || ""}</td><td>${i.notes || ""}</td></tr>`;
          }
          html += `</table>`;
        }

        // Sales
        const sales = db.select().from(schema.salesRecords).where(eq(schema.salesRecords.plantingRecordId, p.plantingRecordId)).orderBy(asc(schema.salesRecords.date)).all();
        if (sales.length > 0) {
          html += `<table><tr><th>Date</th><th>Amount</th><th>Price</th><th>Buyer</th></tr>`;
          for (const s of sales) {
            html += `<tr><td>${formatDate(s.date)}</td><td>${s.amount || ""} ${s.amountUnit || ""}</td><td>$${s.price?.toFixed(2) || "0.00"}</td><td>${s.buyer || ""}</td></tr>`;
          }
          html += `</table>`;
        }
      }
    }
  }

  // Field Reports
  if (options.fieldReportType !== "none") {
    const fieldNames: string[] = [];
    if (options.fieldReportType === "allField") {
      const allFields = db.select().from(schema.fields).orderBy(asc(schema.fields.fieldName)).all();
      fieldNames.push(...allFields.map((f) => f.fieldName));
    } else if (options.fieldName) {
      fieldNames.push(options.fieldName);
    }

    for (const fn of fieldNames) {
      const records = db.select().from(schema.fieldRecords).where(and(eq(schema.fieldRecords.fieldName, fn), eq(schema.fieldRecords.year, options.year))).orderBy(asc(schema.fieldRecords.date)).all();
      if (records.length === 0) continue;

      html += `<h2>Field: ${fn}</h2>`;
      html += `<table><tr><th>Date</th><th>Section</th><th>Description</th></tr>`;
      for (const r of records) {
        html += `<tr><td>${formatDate(r.date)}</td><td>${r.section || ""}</td><td>${r.description || ""}</td></tr>`;
      }
      html += `</table>`;
    }
  }

  // Summary
  if (options.generateSummary) {
    html += `<div class="summary"><h2>Summary</h2>`;
    const totalPlantings = db.select().from(schema.plantingRecords).where(and(eq(schema.plantingRecords.year, options.year), eq(schema.plantingRecords.isActiveRecord, 1))).all().length;
    const allSales = db.select().from(schema.salesRecords).all();
    const totalRevenue = allSales.reduce((sum, s) => sum + (s.price || 0), 0);
    html += `<p>Total active plantings: ${totalPlantings}</p>`;
    html += `<p>Total revenue: $${totalRevenue.toFixed(2)}</p>`;
    html += `</div>`;
  }

  html += `<p style="color: #999; font-size: 11px; margin-top: 32px;">Generated ${new Date().toLocaleDateString()} by Seed to Harvest v2.0</p>`;
  html += `</body></html>`;

  return html;
}

function getPlantingsForReport(cropName: string, cropType: number, year: number) {
  if (cropType === CropType.ANNUAL) {
    return db.select().from(schema.plantingRecords)
      .where(and(eq(schema.plantingRecords.cropName, cropName), eq(schema.plantingRecords.year, year), eq(schema.plantingRecords.isActiveRecord, 1)))
      .orderBy(asc(schema.plantingRecords.cultivarName)).all();
  } else if (cropType === CropType.BIENNIAL) {
    return db.select().from(schema.plantingRecords)
      .where(and(eq(schema.plantingRecords.cropName, cropName), or(eq(schema.plantingRecords.year, year), eq(schema.plantingRecords.year, year - 1)), eq(schema.plantingRecords.isActiveRecord, 1)))
      .orderBy(asc(schema.plantingRecords.cultivarName)).all();
  } else {
    return db.select().from(schema.plantingRecords)
      .where(and(eq(schema.plantingRecords.cropName, cropName), gt(schema.plantingRecords.perennialClosingYear, year), eq(schema.plantingRecords.isActiveRecord, 1)))
      .orderBy(asc(schema.plantingRecords.cultivarName)).all();
  }
}

export async function exportReportAsPdf(html: string): Promise<void> {
  const { uri } = await Print.printToFileAsync({ html });
  await Sharing.shareAsync(uri, { mimeType: "application/pdf", dialogTitle: "Share Report" });
}
