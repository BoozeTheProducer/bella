import { AnimateIn } from "./AnimateIn";

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  label,
  title,
  description,
  align = "center",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <AnimateIn className={`mb-16 max-w-3xl md:mb-24 ${alignClass}`}>
      {label && (
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-accent">
          {label}
        </p>
      )}
      <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mt-6 text-lg leading-relaxed text-muted md:text-xl">
          {description}
        </p>
      )}
    </AnimateIn>
  );
}
