import { z } from "zod";

export const cropSchema = z.object({
  cropName: z.string().min(1, "Crop name is required"),
  cropType: z.number().min(0).max(2),
  defaultAmountUnit: z.string().optional(),
});

export const fieldSchema = z.object({
  fieldName: z.string().min(1, "Field name is required"),
  fieldDescription: z.string().optional(),
  sections: z.string().optional(),
});

export const plantingRecordSchema = z.object({
  cropName: z.string().min(1, "Crop name is required"),
  cultivarName: z.string().optional(),
  plantingDate: z.string().min(1, "Planting date is required"),
  location: z.string().optional(),
  amount: z.string().optional(),
  notes: z.string().optional(),
});

export const harvestRecordSchema = z.object({
  harvestDate: z.string().min(1, "Harvest date is required"),
  harvestAmount: z.string().optional(),
  harvestAmountUnit: z.string().optional(),
  notes: z.string().optional(),
});

export const inputRecordSchema = z.object({
  inputDescription: z.string().min(1, "Description is required"),
  quantity: z.string().optional(),
  inputDate: z.string().min(1, "Date is required"),
  notes: z.string().optional(),
});

export const salesRecordSchema = z.object({
  date: z.string().min(1, "Date is required"),
  amount: z.string().optional(),
  amountUnit: z.string().optional(),
  price: z.number().min(0, "Price must be positive").optional(),
  buyer: z.string().optional(),
  notes: z.string().optional(),
});

export const miscRecordSchema = z.object({
  date: z.string().min(1, "Date is required"),
  description: z.string().min(1, "Description is required"),
});

export const fieldRecordSchema = z.object({
  fieldName: z.string().min(1, "Field name is required"),
  section: z.string().optional(),
  date: z.string().min(1, "Date is required"),
  description: z.string().optional(),
});

export const amountUnitSchema = z.object({
  unitName: z.string().min(1, "Unit name is required"),
  unitNamePlural: z.string().min(1, "Plural name is required"),
});

export type ValidationErrors = Record<string, string>;

export function validateForm<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): { success: true; data: T } | { success: false; errors: ValidationErrors } {
  const result = schema.safeParse(data);
  if (result.success) {
    return { success: true, data: result.data };
  }
  const errors: ValidationErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path.join(".");
    errors[key] = issue.message;
  }
  return { success: false, errors };
}
