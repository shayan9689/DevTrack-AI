import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InsightsClient } from "./insights-client";

export default function InsightsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">AI Insights</h1>
        <p className="text-muted-foreground">
          Short productivity insights based on your data (free HuggingFace model)
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Your insight</CardTitle>
        </CardHeader>
        <CardContent>
          <InsightsClient />
        </CardContent>
      </Card>
    </div>
  );
}
