"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { ApplicationFormData } from "@/lib/validations/application";

export async function createApplicationAction(data: ApplicationFormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { error } = await supabase.from("applications").insert({
    user_id: user.id,
    company: data.company,
    position: data.position,
    status: data.status,
    notes: data.notes || null,
    date_applied: data.date_applied,
  });

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/applications");
  redirect("/dashboard/applications");
}

export async function updateApplicationAction(id: string, data: ApplicationFormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { error } = await supabase
    .from("applications")
    .update({
      company: data.company,
      position: data.position,
      status: data.status,
      notes: data.notes || null,
      date_applied: data.date_applied,
    })
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/applications");
  redirect("/dashboard/applications");
}

export async function deleteApplicationAction(id: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { error } = await supabase
    .from("applications")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/applications");
}
