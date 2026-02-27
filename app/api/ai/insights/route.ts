import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const HF_API = "https://api-inference.huggingface.co/models";
const MODEL = "google/flan-t5-small";

async function fetchUserStats(userId: string) {
  const supabase = await createClient();
  const [projectsRes, applicationsRes, skillsRes, logsRes] = await Promise.all([
    supabase.from("projects").select("id", { count: "exact", head: true }).eq("user_id", userId),
    supabase.from("applications").select("id", { count: "exact", head: true }).eq("user_id", userId),
    supabase.from("skills").select("name, progress_pct").eq("user_id", userId),
    supabase
      .from("daily_logs")
      .select("hours_studied, problems_solved")
      .eq("user_id", userId)
      .gte("log_date", getWeekStart()),
  ]);

  const weeklyHours = (logsRes.data ?? []).reduce((a, l) => a + Number(l.hours_studied), 0);
  const weeklyProblems = (logsRes.data ?? []).reduce((a, l) => a + (l.problems_solved ?? 0), 0);
  const skills = (skillsRes.data ?? []).map((s) => `${s.name}: ${s.progress_pct}%`).slice(0, 5);

  return {
    projectsCount: projectsRes.count ?? 0,
    applicationsCount: applicationsRes.count ?? 0,
    weeklyHours: Math.round(weeklyHours * 10) / 10,
    weeklyProblems,
    skillsSummary: skills.join(", ") || "No skills yet",
  };
}

function getWeekStart(): string {
  const d = new Date();
  d.setDate(d.getDate() - 7);
  return d.toISOString().slice(0, 10);
}

export async function POST() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const key = process.env.HUGGINGFACE_API_KEY;
    if (!key || key === "your-huggingface-token") {
      return NextResponse.json(
        {
          insight: null,
          message:
            "Add your free HuggingFace API key to .env.local (HUGGINGFACE_API_KEY) and restart. Get one at https://huggingface.co/settings/tokens",
        },
        { status: 200 }
      );
    }

    const stats = await fetchUserStats(user.id);
    const prompt = `Productivity summary: ${stats.projectsCount} projects, ${stats.applicationsCount} job applications. This week: ${stats.weeklyHours} hours studied, ${stats.weeklyProblems} problems solved. Skills: ${stats.skillsSummary}. Write one short sentence of encouragement or one practical tip for a developer.`;

    const res = await fetch(`${HF_API}/${MODEL}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: { max_length: 80, do_sample: false },
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      return NextResponse.json(
        {
          insight: null,
          message: `HuggingFace API error (${res.status}). Rate limit or model loading. Try again in a minute.`,
          detail: err.slice(0, 200),
        },
        { status: 200 }
      );
    }

    const data = (await res.json()) as { generated_text?: string };
    const text = Array.isArray(data)
      ? (data[0] as { generated_text?: string })?.generated_text ?? ""
      : data?.generated_text ?? "";

    return NextResponse.json({
      insight: String(text).trim() || "Keep logging your progress for personalized insights.",
      message: null,
    });
  } catch (e) {
    console.error("AI insights error:", e);
    return NextResponse.json(
      {
        insight: null,
        message: e instanceof Error ? e.message : "Something went wrong. Try again.",
      },
      { status: 200 }
    );
  }
}
