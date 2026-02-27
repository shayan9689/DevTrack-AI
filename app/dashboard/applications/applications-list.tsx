import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { ApplicationStatus } from "@/types/database";
import { Pencil, Trash2 } from "lucide-react";
import { DeleteApplicationButton } from "./delete-application-button";

const statusVariant: Record<
  ApplicationStatus,
  "default" | "secondary" | "destructive" | "outline"
> = {
  Applied: "secondary",
  Interview: "default",
  Rejected: "destructive",
  Offer: "outline",
};

type Props = {
  statusFilter?: ApplicationStatus;
};

export async function ApplicationsList({ statusFilter }: Props) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  let query = supabase
    .from("applications")
    .select("*")
    .eq("user_id", user.id)
    .order("date_applied", { ascending: false });
  if (statusFilter) {
    query = query.eq("status", statusFilter);
  }
  const { data: applications } = await query;

  if (!applications?.length) {
    return (
      <p className="py-8 text-center text-muted-foreground">
        No applications yet. Add one to get started.
      </p>
    );
  }

  return (
    <ul className="divide-y">
      {applications.map((app) => (
        <li
          key={app.id}
          className="flex flex-wrap items-center justify-between gap-2 py-4 first:pt-0"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-medium">{app.company}</span>
              <Badge variant={statusVariant[app.status as ApplicationStatus]}>
                {app.status}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{app.position}</p>
            <p className="text-xs text-muted-foreground">
              Applied: {new Date(app.date_applied).toLocaleDateString()}
              {app.notes && ` · ${app.notes}`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
              <Link href={`/dashboard/applications/${app.id}/edit`} aria-label="Edit">
                <Pencil className="h-4 w-4" />
              </Link>
            </Button>
            <DeleteApplicationButton applicationId={app.id} company={app.company} />
          </div>
        </li>
      ))}
    </ul>
  );
}
