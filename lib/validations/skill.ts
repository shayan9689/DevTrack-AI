import { z } from "zod";

export const skillSchema = z.object({
  name: z.string().min(1, "Name is required"),
  progress_pct: z.coerce.number().min(0).max(100),
  deadline: z.string().optional().or(z.literal("")),
});

export type SkillFormData = z.infer<typeof skillSchema>;
