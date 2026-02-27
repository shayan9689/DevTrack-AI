"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export type SkillProgressItem = {
  name: string;
  progress: number;
};

export function SkillProgressChart({ data }: { data: SkillProgressItem[] }) {
  if (!data.length) {
    return (
      <p className="flex h-[280px] items-center justify-center text-sm text-muted-foreground">
        Add skills to see your progress here.
      </p>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 8, right: 8, left: 8, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12 }} />
        <YAxis
          type="category"
          dataKey="name"
          width={100}
          tick={{ fontSize: 12 }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "var(--radius)",
          }}
          formatter={(value: number) => [`${value}%`, "Progress"]}
        />
        <Bar
          dataKey="progress"
          fill="hsl(var(--primary))"
          radius={[0, 4, 4, 0]}
          name="Progress %"
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
