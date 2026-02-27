"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { DailyLogFormData } from "@/lib/validations/daily-log";

export async function upsertDailyLogAction(data: DailyLogFormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { error } = await supabase.from("daily_logs").upsert(
    {
      user_id: user.id,
      log_date: data.log_date,
      hours_studied: data.hours_studied,
      problems_solved: data.problems_solved,
      notes: data.notes || null,
    },
    { onConflict: "user_id,log_date" }
  );

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/logs");
  redirect("/dashboard/logs");
}

export async function deleteDailyLogAction(id: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { error } = await supabase
    .from("daily_logs")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/logs");
}
