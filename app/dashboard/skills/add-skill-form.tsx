"use client";

import { useRouter } from "next/navigation";
import { SkillForm } from "@/components/skills/skill-form";

export function AddSkillForm() {
  const router = useRouter();
  return (
    <SkillForm
      submitLabel="Add skill"
      onSuccess={() => router.refresh()}
    />
  );
}
