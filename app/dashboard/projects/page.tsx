import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { ProjectsList } from "./projects-list";
import { ProjectStatusFilter } from "./project-status-filter";

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const validStatus =
    status === "Building" || status === "Completed" || status === "Paused"
      ? status
      : undefined;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
          <p className="text-muted-foreground">Track your side projects and portfolio</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/projects/new">
            <Plus className="mr-2 h-4 w-4" />
            Add project
          </Link>
        </Button>
      </div>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle>All projects</CardTitle>
          <ProjectStatusFilter currentStatus={validStatus} />
        </CardHeader>
        <CardContent className="pt-0">
          <ProjectsList statusFilter={validStatus} />
        </CardContent>
      </Card>
    </div>
  );
}
