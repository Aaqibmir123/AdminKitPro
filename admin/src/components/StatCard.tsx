import { Badge } from "@/components/Badge";
import type { ReactNode } from "react";

type StatCardProps = {
  label: string;
  value: string;
  delta: string;
  icon: ReactNode;
  tone?: "violet" | "blue" | "amber" | "neutral";
};

export function StatCard({ label, value, delta, icon, tone = "violet" }: StatCardProps) {
  return (
    <article className={`stat-card stat-card-${tone}`}>
      <div className="stat-card-icon">{icon}</div>
      <Badge tone={delta.startsWith("+") ? "success" : tone === "amber" ? "warning" : "info"}>{delta}</Badge>
      <div className="stat-card-label">{label}</div>
      <div className="stat-card-value">{value}</div>
    </article>
  );
}

