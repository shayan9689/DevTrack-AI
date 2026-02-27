import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { ApplicationsList } from "./applications-list";
import { ApplicationStatusFilter } from "./application-status-filter";
import { AddApplicationForm } from "./add-application-form";

export default async function ApplicationsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const validStatus =
    status === "Applied" || status === "Interview" || status === "Rejected" || status === "Offer"
      ? status
      : undefined;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Job applications</h1>
          <p className="text-muted-foreground">Track applications and status</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/applications/new">
            <Plus className="mr-2 h-4 w-4" />
            Add application
          </Link>
        </Button>
      </div>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle>All applications</CardTitle>
          <ApplicationStatusFilter currentStatus={validStatus} />
        </CardHeader>
        <CardContent className="pt-0">
          <ApplicationsList statusFilter={validStatus} />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Quick add</CardTitle>
        </CardHeader>
        <CardContent>
          <AddApplicationForm />
        </CardContent>
      </Card>
    </div>
  );
}
