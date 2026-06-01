"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type RadarDatum = {
  dimension: string;
  score: number;
};

type TrackDatum = {
  name: string;
  mastery: number;
};

const tooltipStyle = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: 8,
  color: "var(--popover-foreground)",
};

export function MasteryRadarChart({ data }: { data: RadarDatum[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%" minWidth={280} minHeight={260}>
      <RadarChart data={data}>
        <PolarGrid stroke="var(--border)" />
        <PolarAngleAxis dataKey="dimension" tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
        <Radar
          dataKey="score"
          stroke="var(--chart-1)"
          fill="var(--chart-1)"
          fillOpacity={0.35}
        />
        <Tooltip contentStyle={tooltipStyle} />
      </RadarChart>
    </ResponsiveContainer>
  );
}

export function TrackMasteryBarChart({ data }: { data: TrackDatum[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%" minWidth={320} minHeight={300}>
      <BarChart data={data} margin={{ left: 12, right: 12, top: 10, bottom: 70 }}>
        <CartesianGrid stroke="var(--border)" vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
          angle={-35}
          textAnchor="end"
          height={80}
        />
        <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
        <Tooltip contentStyle={tooltipStyle} />
        <Bar dataKey="mastery" fill="var(--chart-2)" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
