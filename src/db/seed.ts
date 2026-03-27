import { eq, count } from "drizzle-orm";
import { db } from "./client";
import * as schema from "./schema";

export async function seedDatabase(): Promise<boolean> {
  const settingsRows = db.select().from(schema.appSettings).all();

  if (settingsRows.length > 0) {
    return false; // Not first run
  }

  const currentYear = new Date().getFullYear();

  // Create initial growing season
  db.insert(schema.growingSeasons).values({ year: currentYear }).run();

  // Create app settings
  db.insert(schema.appSettings)
    .values({ selectedSeasonYear: currentYear })
    .run();

  // Seed default amount units
  const defaultUnits = [
    { unitName: "lb", unitNamePlural: "lbs" },
    { unitName: "bunch", unitNamePlural: "bunches" },
    { unitName: "bushel", unitNamePlural: "bushels" },
    { unitName: "head", unitNamePlural: "heads" },
    { unitName: "bag", unitNamePlural: "bags" },
  ];

  const unitCount = db
    .select({ value: count() })
    .from(schema.amountUnits)
    .get();
  if (!unitCount || unitCount.value < 1) {
    for (const unit of defaultUnits) {
      db.insert(schema.amountUnits).values(unit).run();
    }
  }

  return true; // First run
}
