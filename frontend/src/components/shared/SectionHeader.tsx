interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export function SectionHeader({ label, title, subtitle, centered = true }: SectionHeaderProps) {
  return (
    <div className={centered ? "text-center" : ""}>
      {label && <p className="text-brand-from font-semibold text-sm uppercase tracking-widest mb-2">{label}</p>}
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-primary mb-4">{title}</h2>
      {subtitle && <p className="text-text-muted text-lg max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
}
