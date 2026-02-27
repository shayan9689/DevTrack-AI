import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ProjectStatus } from "@/types/database";
import { ExternalLink, Github, Globe } from "lucide-react";

const statusVariant: Record<ProjectStatus, "default" | "secondary" | "destructive" | "outline"> = {
  Building: "default",
  Completed: "secondary",
  Paused: "outline",
};

export default async function BrowsePage() {
  const supabase = await createClient();
  const {
    data: { user: currentUser },
  } = await supabase.auth.getUser();
  if (!currentUser) return null;

  const { data: projects } = await supabase
    .from("projects")
    .select("id, user_id, title, description, tech_stack, status, github_link, live_link, updated_at")
    .eq("is_public", true)
    .order("updated_at", { ascending: false });

  const userIds = Array.from(new Set((projects ?? []).map((p) => p.user_id)));
  const { data: profiles } = await supabase
    .from("profiles")
    .select("id, display_name")
    .in("id", userIds);

  const nameByUserId = new Map(
    (profiles ?? []).map((p) => [p.id, p.display_name || "Anonymous"])
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Browse</h1>
        <p className="text-muted-foreground">
          Projects shared by other users. Turn on &quot;Visible to others&quot; in your project to show it here.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Public projects</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          {!projects?.length ? (
            <p className="py-8 text-center text-muted-foreground">
              No public projects yet. Share your first project from Projects → edit → &quot;Visible to others&quot;.
            </p>
          ) : (
            <ul className="divide-y">
              {projects.map((p) => (
                <li
                  key={p.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-4 first:pt-0"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{p.title}</span>
                      <Badge variant={statusVariant[p.status as ProjectStatus]}>
                        {p.status}
                      </Badge>
                    </div>
                    {p.description && (
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {p.description}
                      </p>
                    )}
                    {p.tech_stack?.length > 0 && (
                      <p className="text-xs text-muted-foreground">
                        {p.tech_stack.join(", ")}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground">
                      By {nameByUserId.get(p.user_id)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {p.github_link && (
                      <a
                        href={p.github_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                        aria-label="GitHub"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    )}
                    {p.live_link && (
                      <a
                        href={p.live_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                        aria-label="Live"
                      >
                        <Globe className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
