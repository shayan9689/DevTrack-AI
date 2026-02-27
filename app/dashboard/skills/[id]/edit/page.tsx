import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { SkillForm } from "@/components/skills/skill-form";

export default async function EditSkillPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: skill } = await supabase
    .from("skills")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (!skill) notFound();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/dashboard/skills" aria-label="Back">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Edit skill</h1>
          <p className="text-muted-foreground">{skill.name}</p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Skill details</CardTitle>
        </CardHeader>
        <CardContent>
          <SkillForm skill={skill} submitLabel="Update skill" />
        </CardContent>
      </Card>
    </div>
  );
}
