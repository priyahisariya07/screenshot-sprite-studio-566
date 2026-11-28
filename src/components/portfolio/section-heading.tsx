import type { ReactNode } from "react";

export function SectionHeading({ number, label, title, description, action }: { number: string; label: string; title: string; description?: string; action?: ReactNode }) {
  return <div className="section-top"><div><p className="eyebrow">{number} / {label}</p><h2 className="section-heading">{title}</h2>{description && <p className="section-description">{description}</p>}</div>{action}</div>;
}