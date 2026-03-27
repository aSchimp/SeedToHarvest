export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function toISODate(date: Date): string {
  return date.toISOString().split("T")[0];
}

export function todayISO(): string {
  return toISODate(new Date());
}

export function getMinMaxDate(
  cropType: number,
  seasonYear: number,
  plantingType: number,
  parentPlantingDate?: string
): { minDate: Date; maxDate: Date } {
  let minDate: Date;
  let maxDate: Date;

  if (plantingType === 0) {
    // Regular planting
    switch (cropType) {
      case 0: // Annual
        minDate = new Date(seasonYear - 1, 6, 1); // Jul 1 prev year
        maxDate = new Date(seasonYear + 1, 5, 30); // Jun 30 next year
        break;
      case 1: // Biennial
      case 2: // Perennial
      default:
        minDate = new Date(seasonYear, 0, 1); // Jan 1
        maxDate = new Date(seasonYear, 11, 31); // Dec 31
        break;
    }
  } else {
    // Pot-on or Transplant
    const parentDate = parentPlantingDate
      ? new Date(parentPlantingDate + "T00:00:00")
      : new Date(seasonYear, 0, 1);

    switch (cropType) {
      case 0: // Annual
        minDate = parentDate;
        maxDate = new Date(seasonYear + 1, 5, 30);
        break;
      case 1: // Biennial
      case 2: // Perennial
      default:
        minDate = new Date(
          Math.max(new Date(seasonYear, 0, 1).getTime(), parentDate.getTime())
        );
        maxDate = new Date(seasonYear, 11, 31);
        break;
    }
  }

  return { minDate, maxDate };
}

export function clampDate(date: Date, min: Date, max: Date): Date {
  if (date < min) return min;
  if (date > max) return max;
  return date;
}
