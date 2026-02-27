"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { ProfileCompleteFormData } from "@/lib/validations/profile";

export async function completeProfileAction(data: ProfileCompleteFormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { error } = await supabase
    .from("profiles")
    .update({
      display_name: data.display_name,
      age: data.age ?? null,
      gender: data.gender || null,
      avatar_url: data.avatar_url || null,
      profile_completed_at: new Date().toISOString(),
    })
    .eq("id", user.id);

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/complete-profile");
  redirect("/dashboard?welcome=1");
}
