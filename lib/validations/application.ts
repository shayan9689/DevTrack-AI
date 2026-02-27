import { z } from "zod";

const applicationStatusEnum = z.enum(["Applied", "Interview", "Rejected", "Offer"]);

export const applicationSchema = z.object({
  company: z.string().min(1, "Company is required"),
  position: z.string().min(1, "Position is required"),
  status: applicationStatusEnum.default("Applied"),
  notes: z.string().optional(),
  date_applied: z.string().min(1, "Date is required"),
});

export type ApplicationFormData = z.infer<typeof applicationSchema>;
