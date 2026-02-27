import { z } from "zod";

export const dailyLogSchema = z.object({
  log_date: z.string().min(1, "Date is required"),
  hours_studied: z.coerce.number().min(0),
  problems_solved: z.coerce.number().min(0),
  notes: z.string().optional(),
});

export type DailyLogFormData = z.infer<typeof dailyLogSchema>;
