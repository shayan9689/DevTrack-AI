import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CompleteProfileForm } from "./complete-profile-form";

export default async function CompleteProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("profile_completed_at, display_name, age, gender, avatar_url")
    .eq("id", user.id)
    .single();

  if (profile?.profile_completed_at) {
    redirect("/dashboard");
  }

  return (
    <div className="mx-auto max-w-md space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Complete your profile</h1>
        <p className="text-muted-foreground">
          Add a few details so others can recognize you
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Your details</CardTitle>
          <CardDescription>You can update these later from your profile</CardDescription>
        </CardHeader>
        <CardContent>
          <CompleteProfileForm
            defaultValues={{
              display_name: profile?.display_name ?? user.email?.split("@")[0] ?? "",
              age: profile?.age ?? undefined,
              gender: profile?.gender ?? "",
              avatar_url: profile?.avatar_url ?? "",
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
