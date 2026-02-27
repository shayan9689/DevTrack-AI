"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

type Response = {
  insight: string | null;
  message: string | null;
};

export function InsightsClient() {
  const [insight, setInsight] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function fetchInsight() {
    setLoading(true);
    setInsight(null);
    setMessage(null);
    try {
      const res = await fetch("/api/ai/insights", { method: "POST" });
      const data: Response = await res.json();
      setInsight(data.insight ?? null);
      setMessage(data.message ?? null);
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Failed to fetch");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <Button onClick={fetchInsight} disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Generating…
          </>
        ) : (
          "Generate insight"
        )}
      </Button>
      {message && !insight && (
        <p className="rounded-md bg-muted p-3 text-sm text-muted-foreground">
          {message}
        </p>
      )}
      {insight && (
        <blockquote className="border-l-4 border-primary pl-4 italic text-foreground">
          {insight}
        </blockquote>
      )}
    </div>
  );
}
