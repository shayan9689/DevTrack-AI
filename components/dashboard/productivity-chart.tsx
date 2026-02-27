"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export type ProductivityDay = {
  date: string;
  hours: number;
  problems: number;
  label: string;
};

export function ProductivityChart({ data }: { data: ProductivityDay[] }) {
  if (!data.length) {
    return (
      <p className="flex h-[280px] items-center justify-center text-sm text-muted-foreground">
        Log some days in Daily Logs to see your productivity here.
      </p>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 12 }}
          className="text-muted-foreground"
        />
        <YAxis yAxisId="left" tick={{ fontSize: 12 }} />
        <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "var(--radius)",
          }}
          labelStyle={{ color: "hsl(var(--foreground))" }}
          formatter={(value: number, name: string) => [
            name === "hours" ? `${value} hrs` : value,
            name === "hours" ? "Hours studied" : "Problems solved",
          ]}
          labelFormatter={(_, payload) =>
            payload[0]?.payload?.date ? String(payload[0].payload.date) : ""
          }
        />
        <Legend
          formatter={(value) =>
            value === "hours" ? "Hours studied" : "Problems solved"
          }
        />
        <Bar
          yAxisId="left"
          dataKey="hours"
          name="hours"
          fill="hsl(var(--primary))"
          radius={[4, 4, 0, 0]}
        />
        <Bar
          yAxisId="right"
          dataKey="problems"
          name="problems"
          fill="hsl(142 76% 36%)"
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
