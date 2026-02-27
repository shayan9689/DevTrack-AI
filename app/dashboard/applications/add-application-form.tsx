"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { applicationSchema, type ApplicationFormData } from "@/lib/validations/application";
import { createApplicationAction } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ApplicationStatus } from "@/types/database";

export function AddApplicationForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      status: "Applied",
      date_applied: new Date().toISOString().slice(0, 10),
    },
  });

  const status = watch("status") ?? "Applied";

  async function onSubmit(data: ApplicationFormData) {
    await createApplicationAction(data);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-wrap gap-4">
      <div className="space-y-1">
        <Label htmlFor="company">Company</Label>
        <Input id="company" {...register("company")} placeholder="Company name" className="w-40" />
        {errors.company && (
          <p className="text-xs text-destructive">{errors.company.message}</p>
        )}
      </div>
      <div className="space-y-1">
        <Label htmlFor="position">Position</Label>
        <Input id="position" {...register("position")} placeholder="Role" className="w-40" />
        {errors.position && (
          <p className="text-xs text-destructive">{errors.position.message}</p>
        )}
      </div>
      <div className="space-y-1">
        <Label>Status</Label>
        <Select value={status} onValueChange={(v) => setValue("status", v as ApplicationStatus)}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Applied">Applied</SelectItem>
            <SelectItem value="Interview">Interview</SelectItem>
            <SelectItem value="Rejected">Rejected</SelectItem>
            <SelectItem value="Offer">Offer</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-1">
        <Label htmlFor="date_applied">Date</Label>
        <Input id="date_applied" type="date" {...register("date_applied")} className="w-40" />
        {errors.date_applied && (
          <p className="text-xs text-destructive">{errors.date_applied.message}</p>
        )}
      </div>
      <div className="space-y-1">
        <Label htmlFor="notes">Notes</Label>
        <Input id="notes" {...register("notes")} placeholder="Optional" className="w-48" />
      </div>
      <div className="flex items-end">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Adding…" : "Add"}
        </Button>
      </div>
    </form>
  );
}
