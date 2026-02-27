import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { ProductivityChart } from "@/components/dashboard/productivity-chart";
import { SkillProgressChart } from "@/components/dashboard/skill-progress-chart";
import { getProductivityChartData, getSkillProgressChartData } from "@/lib/dashboard-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WelcomeBanner } from "@/components/dashboard/welcome-banner";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ welcome?: string }>;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("profile_completed_at, display_name")
    .eq("id", user.id)
    .single();
  if (!profile?.profile_completed_at) {
    redirect("/dashboard/complete-profile");
  }

  const { welcome } = await searchParams;

  const [productivityData, skillData] = await Promise.all([
    getProductivityChartData(user.id),
    getSkillProgressChartData(user.id),
  ]);

  return (
    <div className="space-y-6">
      {welcome === "1" && <WelcomeBanner user={user} profile={profile} />}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your productivity and progress
        </p>
      </div>
      <StatsCards userId={user.id} />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="transition-shadow duration-200 hover:shadow-card-hover">
          <CardHeader>
            <CardTitle>Weekly productivity</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <ProductivityChart data={productivityData} />
          </CardContent>
        </Card>
        <Card className="transition-shadow duration-200 hover:shadow-card-hover">
          <CardHeader>
            <CardTitle>Skill progress</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <SkillProgressChart data={skillData} />
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Welcome</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Use the sidebar to manage projects, skills, job applications, and
            daily logs. Visit AI Insights for productivity tips.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
