"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { projectSchema, type ProjectFormData } from "@/lib/validations/project";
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
import { createProjectAction, updateProjectAction } from "@/app/dashboard/projects/actions";
import type { Project, ProjectStatus } from "@/types/database";

type Props = {
  project?: Project;
};

export function ProjectForm({ project }: Props) {
  const isEdit = !!project;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: project
      ? {
          title: project.title,
          description: project.description ?? "",
          tech_stack: project.tech_stack ?? [],
          status: project.status,
          github_link: project.github_link ?? "",
          live_link: project.live_link ?? "",
          is_public: project.is_public ?? false,
        }
      : {
          status: "Building" as const,
          tech_stack: [],
          is_public: false,
        },
  });

  const status = watch("status") ?? "Building";

  async function onSubmit(data: ProjectFormData) {
    const raw = data.tech_stack as string[] | string;
    const techStack: string[] = Array.isArray(raw)
      ? raw
      : typeof raw === "string"
        ? raw ? raw.split(",").map((s) => s.trim()).filter(Boolean) : []
        : [];
    const payload: ProjectFormData = {
      ...data,
      github_link: data.github_link || undefined,
      live_link: data.live_link || undefined,
      tech_stack: techStack,
    };

    if (isEdit) {
      await updateProjectAction(project.id, payload);
    } else {
      await createProjectAction(payload);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" {...register("title")} placeholder="My Awesome App" />
        {errors.title && (
          <p className="text-sm text-destructive">{errors.title.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Input
          id="description"
          {...register("description")}
          placeholder="Short description"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="tech_stack">Tech stack (comma-separated)</Label>
        <Input
          id="tech_stack"
          placeholder="React, Next.js, TypeScript"
          value={
            Array.isArray(watch("tech_stack"))
              ? (watch("tech_stack") as string[]).join(", ")
              : ""
          }
          onChange={(e) =>
            setValue(
              "tech_stack",
              e.target.value
                ? e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
                : []
            )
          }
        />
      </div>
      <div className="space-y-2">
        <Label>Status</Label>
        <Select
          value={status}
          onValueChange={(v) => setValue("status", v as ProjectStatus)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Building">Building</SelectItem>
            <SelectItem value="Completed">Completed</SelectItem>
            <SelectItem value="Paused">Paused</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="github_link">GitHub link</Label>
        <Input
          id="github_link"
          type="url"
          {...register("github_link")}
          placeholder="https://github.com/..."
        />
        {errors.github_link && (
          <p className="text-sm text-destructive">{errors.github_link.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="live_link">Live link</Label>
        <Input
          id="live_link"
          type="url"
          {...register("live_link")}
          placeholder="https://..."
        />
        {errors.live_link && (
          <p className="text-sm text-destructive">{errors.live_link.message}</p>
        )}
      </div>
      <div className="flex items-center gap-2">
        <input
          id="is_public"
          type="checkbox"
          className="h-4 w-4 rounded border-input"
          {...register("is_public")}
        />
        <Label htmlFor="is_public" className="cursor-pointer font-normal">
          Visible to others (show on Browse so other users can see this project)
        </Label>
      </div>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving…" : isEdit ? "Update project" : "Create project"}
      </Button>
    </form>
  );
}
