"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { dailyLogSchema, type DailyLogFormData } from "@/lib/validations/daily-log";
import { upsertDailyLogAction } from "@/app/dashboard/logs/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { DailyLog } from "@/types/database";

type Props = {
  log: DailyLog | null;
  date: string;
};

export function EditLogForm({ log, date }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<DailyLogFormData>({
    resolver: zodResolver(dailyLogSchema),
    defaultValues: log
      ? {
          log_date: log.log_date,
          hours_studied: Number(log.hours_studied),
          problems_solved: log.problems_solved,
          notes: log.notes ?? "",
        }
      : {
          log_date: date,
          hours_studied: 0,
          problems_solved: 0,
          notes: "",
        },
  });

  async function onSubmit(data: DailyLogFormData) {
    await upsertDailyLogAction(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="log_date">Date</Label>
        <Input id="log_date" type="date" {...register("log_date")} />
        {errors.log_date && (
          <p className="text-sm text-destructive">{errors.log_date.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="hours_studied">Hours studied</Label>
        <Input
          id="hours_studied"
          type="number"
          min={0}
          step={0.5}
          {...register("hours_studied")}
        />
        {errors.hours_studied && (
          <p className="text-sm text-destructive">{errors.hours_studied.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="problems_solved">Problems solved</Label>
        <Input
          id="problems_solved"
          type="number"
          min={0}
          {...register("problems_solved")}
        />
        {errors.problems_solved && (
          <p className="text-sm text-destructive">{errors.problems_solved.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="notes">Notes (optional)</Label>
        <Input id="notes" {...register("notes")} />
      </div>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving…" : "Save log"}
      </Button>
    </form>
  );
}
