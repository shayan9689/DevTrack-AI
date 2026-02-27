import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { EditLogForm } from "./edit-log-form";

export default async function EditLogPage({
  params,
}: {
  params: Promise<{ date: string }>;
}) {
  const { date } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: log } = await supabase
    .from("daily_logs")
    .select("*")
    .eq("user_id", user.id)
    .eq("log_date", date)
    .single();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/dashboard/logs" aria-label="Back">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Edit log — {new Date(date).toLocaleDateString()}
          </h1>
          <p className="text-muted-foreground">Update hours and problems</p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Log details</CardTitle>
        </CardHeader>
        <CardContent>
          <EditLogForm log={log} date={date} />
        </CardContent>
      </Card>
    </div>
  );
}
