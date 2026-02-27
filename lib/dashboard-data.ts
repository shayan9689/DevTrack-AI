import { createClient } from "@/lib/supabase/server";
import type { ProductivityDay } from "@/components/dashboard/productivity-chart";
import type { SkillProgressItem } from "@/components/dashboard/skill-progress-chart";

export async function getProductivityChartData(userId: string): Promise<ProductivityDay[]> {
  const supabase = await createClient();
  const days: ProductivityDay[] = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
    days.push({ date: dateStr, label, hours: 0, problems: 0 });
  }

  const { data: logs } = await supabase
    .from("daily_logs")
    .select("log_date, hours_studied, problems_solved")
    .eq("user_id", userId)
    .gte("log_date", days[0].date)
    .lte("log_date", days[days.length - 1].date);

  const byDate = new Map<string | undefined, { hours: number; problems: number }>();
  logs?.forEach((row) => {
    byDate.set(row.log_date, {
      hours: Number(row.hours_studied ?? 0),
      problems: row.problems_solved ?? 0,
    });
  });

  return days.map((day) => {
    const entry = byDate.get(day.date);
    return {
      ...day,
      hours: entry?.hours ?? 0,
      problems: entry?.problems ?? 0,
    };
  });
}

export async function getSkillProgressChartData(userId: string): Promise<SkillProgressItem[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("skills")
    .select("name, progress_pct")
    .eq("user_id", userId)
    .order("progress_pct", { ascending: false })
    .limit(10);
  return (data ?? []).map((s) => ({ name: s.name, progress: s.progress_pct }));
}
