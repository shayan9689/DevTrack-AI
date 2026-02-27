import { z } from "zod";

const projectStatusEnum = z.enum(["Building", "Completed", "Paused"]);

export const projectSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  tech_stack: z.array(z.string()).default([]),
  status: projectStatusEnum.default("Building"),
  github_link: z.string().url().optional().or(z.literal("")),
  live_link: z.string().url().optional().or(z.literal("")),
  is_public: z.boolean().default(false),
});

export type ProjectFormData = z.infer<typeof projectSchema>;
