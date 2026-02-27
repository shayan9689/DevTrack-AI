import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { ProjectStatus } from "@/types/database";
import { Pencil, ExternalLink, Github } from "lucide-react";
import { DeleteProjectButton } from "./delete-project-button";

const statusVariant: Record<ProjectStatus, "default" | "secondary" | "destructive" | "outline"> = {
  Building: "default",
  Completed: "secondary",
  Paused: "outline",
};

type ProjectsListProps = {
  statusFilter?: "Building" | "Completed" | "Paused";
};

export async function ProjectsList({ statusFilter }: ProjectsListProps) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  let query = supabase
    .from("projects")
    .select("*")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false });
  if (statusFilter) {
    query = query.eq("status", statusFilter);
  }
  const { data: projects } = await query;

  if (!projects?.length) {
    return (
      <p className="py-8 text-center text-muted-foreground">
        No projects yet. Add your first project to get started.
      </p>
    );
  }

  return (
    <ul className="divide-y">
      {projects.map((p) => (
        <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 py-4 first:pt-0">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-medium">{p.title}</span>
              <Badge variant={statusVariant[p.status as ProjectStatus]}>{p.status}</Badge>
              {p.is_public && (
                <Badge variant="outline" className="text-xs">Public</Badge>
              )}
            </div>
            {p.description && (
              <p className="text-sm text-muted-foreground line-clamp-1">{p.description}</p>
            )}
            {p.tech_stack?.length > 0 && (
              <p className="text-xs text-muted-foreground">
                {p.tech_stack.join(", ")}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {p.github_link && (
              <Button variant="ghost" size="icon" asChild>
                <a href={p.github_link} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github className="h-4 w-4" />
                </a>
              </Button>
            )}
            {p.live_link && (
              <Button variant="ghost" size="icon" asChild>
                <a href={p.live_link} target="_blank" rel="noopener noreferrer" aria-label="Live">
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            )}
            <Button variant="ghost" size="icon" asChild>
              <Link href={`/dashboard/projects/${p.id}/edit`} aria-label="Edit">
                <Pencil className="h-4 w-4" />
              </Link>
            </Button>
            <DeleteProjectButton projectId={p.id} projectTitle={p.title} />
          </div>
        </li>
      ))}
    </ul>
  );
}
