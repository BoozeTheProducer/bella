import { type ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export function GlassCard({ children, className = "" }: GlassCardProps) {
  return (
    <div
      className={`rounded-2xl border border-border bg-card p-8 transition-all duration-500 hover:border-border-hover md:p-10 ${className}`}
    >
      {children}
    </div>
  );
}
