"use client";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { DayTotal } from "../lib/water/queries";

export default function DayChart({ days }: { days: DayTotal[] }) {
  const data = days.map((d) => ({ ...d, label: d.day.slice(5) }));
  return (
    <div className="chart">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="label" stroke="var(--ink-muted)" tick={{ fill: "var(--ink-muted)", fontSize: 11 }} interval={2} />
          <YAxis stroke="var(--ink-muted)" tick={{ fill: "var(--ink-muted)", fontSize: 11 }} unit=" ml" width={64} />
          <Tooltip
            cursor={{ fill: "var(--surface-muted)" }}
            contentStyle={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--ink)" }}
            formatter={(v) => [`${v} ml`, "Total"]}
            labelFormatter={(l) => String(l)}
          />
          <Bar dataKey="total" fill="var(--chart-1)" radius={[3, 3, 0, 0]} isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
