"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle } from "lucide-react";
import type { User } from "@supabase/supabase-js";

type Profile = { display_name?: string | null };

export function WelcomeBanner({
  user,
  profile,
}: {
  user: User;
  profile?: Profile | null;
}) {
  const router = useRouter();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      router.replace("/dashboard", { scroll: false });
    }, 5000);
    return () => clearTimeout(t);
  }, [router]);

  if (!visible) return null;

  const name = profile?.display_name?.trim() || user.email?.split("@")[0] || user.email || "there";

  return (
    <div
      className="fixed left-1/2 top-6 z-50 flex w-auto max-w-[280px] -translate-x-1/2 items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 shadow-lg text-emerald-800 dark:text-emerald-200"
      role="status"
    >
      <CheckCircle className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
      <p className="truncate text-sm font-medium">
        Logged in as <span className="font-semibold">{name}</span>
      </p>
    </div>
  );
}
