import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FolderKanban, Briefcase, Sparkles, TrendingUp } from "lucide-react";

async function getStats(userId: string) {
  const supabase = await createClient();

  const [projectsRes, applicationsRes, skillsRes, logsRes] = await Promise.all([
    supabase.from("projects").select("id", { count: "exact", head: true }).eq("user_id", userId),
    supabase.from("applications").select("id", { count: "exact", head: true }).eq("user_id", userId),
    supabase.from("skills").select("progress_pct").eq("user_id", userId),
    supabase
      .from("daily_logs")
      .select("hours_studied, problems_solved")
      .eq("user_id", userId)
      .gte("log_date", getWeekStart()),
  ]);

  const projectsCount = projectsRes.count ?? 0;
  const applicationsCount = applicationsRes.count ?? 0;

  const skills = skillsRes.data ?? [];
  const avgSkillProgress =
    skills.length > 0
      ? Math.round(
          skills.reduce((acc, s) => acc + s.progress_pct, 0) / skills.length
        )
      : 0;

  const logs = logsRes.data ?? [];
  const weeklyHours = logs.reduce((acc, l) => acc + Number(l.hours_studied), 0);
  const weeklyProblems = logs.reduce((acc, l) => acc + (l.problems_solved ?? 0), 0);
  const productivityScore = Math.min(100, Math.round(weeklyHours * 5 + weeklyProblems * 2));

  return {
    projectsCount,
    applicationsCount,
    skillProgress: avgSkillProgress,
    productivityScore,
  };
}

function getWeekStart(): string {
  const d = new Date();
  d.setDate(d.getDate() - 7);
  return d.toISOString().slice(0, 10);
}

export async function StatsCards({ userId }: { userId: string }) {
  const stats = await getStats(userId);

  const cards = [
    {
      title: "Weekly productivity",
      value: `${stats.productivityScore}%`,
      icon: TrendingUp,
    },
    {
      title: "Projects",
      value: stats.projectsCount,
      icon: FolderKanban,
    },
    {
      title: "Job applications",
      value: stats.applicationsCount,
      icon: Briefcase,
    },
    {
      title: "Skill progress",
      value: `${stats.skillProgress}%`,
      icon: Sparkles,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Card
            key={card.title}
            className="transition-shadow duration-200 hover:shadow-card-hover"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-violet-500/20 text-primary">
                <Icon className="h-4 w-4" />
              </span>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold tracking-tight">{card.value}</div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
