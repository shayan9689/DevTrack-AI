"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Pencil, Trash2 } from "lucide-react";
import { deleteSkillAction } from "./actions";
import type { Skill } from "@/types/database";

export function SkillsList({ skills }: { skills: Skill[] }) {
  const router = useRouter();

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete "${name}"?`)) return;
    await deleteSkillAction(id);
    router.refresh();
  }

  if (!skills.length) {
    return (
      <p className="py-8 text-center text-muted-foreground">
        No skills yet. Add one above to get started.
      </p>
    );
  }

  return (
    <ul className="divide-y">
      {skills.map((skill) => (
        <li key={skill.id} className="flex flex-col gap-2 py-4 first:pt-0">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0 flex-1">
              <span className="font-medium">{skill.name}</span>
              {skill.deadline && (
                <span className="ml-2 text-sm text-muted-foreground">
                  Deadline: {new Date(skill.deadline).toLocaleDateString()}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" asChild>
                <Link href={`/dashboard/skills/${skill.id}/edit`} aria-label="Edit">
                  <Pencil className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleDelete(skill.id, skill.name)}
                aria-label="Delete"
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <Progress value={skill.progress_pct} className="h-2" />
          <p className="text-sm text-muted-foreground">{skill.progress_pct}%</p>
        </li>
      ))}
    </ul>
  );
}
