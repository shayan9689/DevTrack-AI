import { z } from "zod";

export const profileCompleteSchema = z.object({
  display_name: z.string().min(1, "Name is required"),
  age: z.preprocess(
    (v) => (v === "" || v === undefined ? undefined : Number(v)),
    z.number().min(1).max(150).optional()
  ),
  gender: z.string().optional(),
  avatar_url: z.string().url().optional().or(z.literal("")),
});

export type ProfileCompleteFormData = z.infer<typeof profileCompleteSchema>;
