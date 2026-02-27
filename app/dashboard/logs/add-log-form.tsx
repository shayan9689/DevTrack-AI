"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { dailyLogSchema, type DailyLogFormData } from "@/lib/validations/daily-log";
import { upsertDailyLogAction } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Props = {
  defaultDate: string;
};

export function AddLogForm({ defaultDate }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<DailyLogFormData>({
    resolver: zodResolver(dailyLogSchema),
    defaultValues: {
      log_date: defaultDate,
      hours_studied: 0,
      problems_solved: 0,
      notes: "",
    },
  });

  async function onSubmit(data: DailyLogFormData) {
    await upsertDailyLogAction(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-wrap items-end gap-4">
      <div className="space-y-1">
        <Label htmlFor="log_date">Date</Label>
        <Input id="log_date" type="date" {...register("log_date")} className="w-40" />
        {errors.log_date && (
          <p className="text-xs text-destructive">{errors.log_date.message}</p>
        )}
      </div>
      <div className="space-y-1">
        <Label htmlFor="hours_studied">Hours studied</Label>
        <Input
          id="hours_studied"
          type="number"
          min={0}
          step={0.5}
          {...register("hours_studied")}
          className="w-24"
        />
        {errors.hours_studied && (
          <p className="text-xs text-destructive">{errors.hours_studied.message}</p>
        )}
      </div>
      <div className="space-y-1">
        <Label htmlFor="problems_solved">Problems solved</Label>
        <Input
          id="problems_solved"
          type="number"
          min={0}
          {...register("problems_solved")}
          className="w-24"
        />
        {errors.problems_solved && (
          <p className="text-xs text-destructive">{errors.problems_solved.message}</p>
        )}
      </div>
      <div className="space-y-1">
        <Label htmlFor="notes">Notes (optional)</Label>
        <Input id="notes" {...register("notes")} placeholder="What did you work on?" className="w-48" />
      </div>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving…" : "Save log"}
      </Button>
    </form>
  );
}
