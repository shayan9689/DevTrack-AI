"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { skillSchema, type SkillFormData } from "@/lib/validations/skill";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Skill } from "@/types/database";

type Props = {
  skill?: Skill;
  onSuccess?: () => void;
  onCancel?: () => void;
  submitLabel?: string;
};

export function SkillForm({ skill, onSuccess, onCancel, submitLabel }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SkillFormData>({
    resolver: zodResolver(skillSchema),
    defaultValues: skill
      ? {
          name: skill.name,
          progress_pct: skill.progress_pct,
          deadline: skill.deadline ?? "",
        }
      : undefined,
  });

  async function onSubmit(data: SkillFormData) {
    const { createSkillAction, updateSkillAction } = await import("@/app/dashboard/skills/actions");
    if (skill) {
      await updateSkillAction(skill.id, data);
      // updateSkillAction redirects
    } else {
      await createSkillAction(data);
      onSuccess?.();
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Skill name</Label>
        <Input id="name" {...register("name")} placeholder="e.g. TypeScript" />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="progress_pct">Progress (%)</Label>
        <Input
          id="progress_pct"
          type="number"
          min={0}
          max={100}
          {...register("progress_pct")}
        />
        {errors.progress_pct && (
          <p className="text-sm text-destructive">{errors.progress_pct.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="deadline">Deadline (optional)</Label>
        <Input id="deadline" type="date" {...register("deadline")} />
        {errors.deadline && (
          <p className="text-sm text-destructive">{errors.deadline.message}</p>
        )}
      </div>
      <div className="flex gap-2">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving…" : submitLabel ?? (skill ? "Update" : "Add skill")}
        </Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
