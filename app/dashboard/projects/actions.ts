"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { ProjectFormData } from "@/lib/validations/project";

export async function createProjectAction(data: ProjectFormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/login");
  }

  const { error } = await supabase.from("projects").insert({
    user_id: user.id,
    title: data.title,
    description: data.description || null,
    tech_stack: data.tech_stack ?? [],
    status: data.status,
    github_link: data.github_link || null,
    live_link: data.live_link || null,
    is_public: data.is_public ?? false,
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/projects");
  revalidatePath("/dashboard/browse");
  redirect("/dashboard/projects");
}

export async function updateProjectAction(id: string, data: ProjectFormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/login");
  }

  const { error } = await supabase
    .from("projects")
    .update({
      title: data.title,
      description: data.description || null,
      tech_stack: data.tech_stack ?? [],
      status: data.status,
      github_link: data.github_link || null,
      live_link: data.live_link || null,
      is_public: data.is_public ?? false,
    })
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/projects");
  revalidatePath("/dashboard/browse");
  redirect("/dashboard/projects");
}

export async function deleteProjectAction(id: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/login");
  }

  const { error } = await supabase
    .from("projects")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/projects");
  revalidatePath("/dashboard/browse");
  redirect("/dashboard/projects");
}
