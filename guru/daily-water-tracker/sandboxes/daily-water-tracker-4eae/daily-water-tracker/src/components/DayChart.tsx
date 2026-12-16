"use client";
import { CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { DayTotal } from "../lib/water/queries";

export default function DayChart({ days }: { days: DayTotal[] }) {
  const data = days.map((d) => ({ ...d, label: d.day.slice(5) }));
  return (
    <div className="chart">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="label" stroke="var(--ink-muted)" tick={{ fill: "var(--ink-muted)", fontSize: 11 }} interval={2} />
          <YAxis domain={[0, (max: number) => Math.max(max, 2000)]} stroke="var(--ink-muted)" tick={{ fill: "var(--ink-muted)", fontSize: 11 }} unit=" ml" width={64} />
          <Tooltip
            cursor={{ stroke: "var(--border)" }}
            contentStyle={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--ink)" }}
            formatter={(v) => [`${v} ml`, "Total"]}
            labelFormatter={(l) => String(l)}
          />
          <ReferenceLine y={2000} stroke="var(--ink-muted)" strokeDasharray="6 4" label={{ value: "Goal 2000 ml", position: "insideTopRight", fill: "var(--ink-muted)", fontSize: 11 }} />
          <Line type="linear" dataKey="total" stroke="var(--chart-1)" strokeWidth={2} dot={false} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
