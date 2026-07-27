import { GlassCard } from "./GlassCard";
import { AnimateIn } from "./AnimateIn";

interface StatCardProps {
  label: string;
  value: string;
  sublabel?: string;
  delay?: number;
}

export function StatCard({ label, value, sublabel, delay = 0 }: StatCardProps) {
  return (
    <AnimateIn delay={delay}>
      <GlassCard>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
          {label}
        </p>
        <p className="mt-5 text-3xl font-bold tracking-tight text-white md:text-4xl">
          {value}
        </p>
        {sublabel && (
          <p className="mt-2 text-sm text-muted/70">{sublabel}</p>
        )}
      </GlassCard>
    </AnimateIn>
  );
}
