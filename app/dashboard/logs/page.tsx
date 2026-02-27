import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LogsList } from "./logs-list";
import { AddLogForm } from "./add-log-form";

export default async function LogsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: logs } = await supabase
    .from("daily_logs")
    .select("*")
    .eq("user_id", user.id)
    .order("log_date", { ascending: false })
    .limit(30);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Daily logs</h1>
        <p className="text-muted-foreground">
          Log hours studied and problems solved to track productivity
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Log today</CardTitle>
        </CardHeader>
        <CardContent>
          <AddLogForm defaultDate={new Date().toISOString().slice(0, 10)} />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Recent logs</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <LogsList logs={logs ?? []} />
        </CardContent>
      </Card>
    </div>
  );
}
