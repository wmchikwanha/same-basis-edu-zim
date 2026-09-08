import { cn } from "@/lib/utils";
import { SUPPORT_LEVEL_LABEL, type LsefPillar, type SupportLevel } from "@/lib/demo-data";
import { Circle, Layers, Mountain, Waves, Sparkles, Languages, ShieldAlert } from "lucide-react";

const levelStyles: Record<SupportLevel, { className: string; icon: typeof Circle }> = {
  "Level 1": { className: "bg-neutral-badge-soft text-muted-foreground", icon: Circle },
  "Level 2": { className: "bg-info-soft text-info", icon: Layers },
  "Level 3": { className: "bg-ai-soft text-ai-foreground", icon: Waves },
  "Level 4": { className: "bg-warning-soft text-warning", icon: Mountain },
};

export function SupportLevelBadge({
  level,
  className,
}: {
  level: SupportLevel;
  className?: string;
}) {
  const style = levelStyles[level] ?? levelStyles["Level 1"];
  const Icon = style.icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        style.className,
        className,
      )}
      title={SUPPORT_LEVEL_LABEL[level]}
    >
      <Icon size={12} aria-hidden="true" />
      {level}
    </span>
  );
}

export function LanguageBadge({ language }: { language: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full bg-accent/25 px-2.5 py-1 text-xs font-medium text-foreground"
      title={`Home language: ${language}`}
    >
      <Languages size={12} aria-hidden="true" />
      {language}
    </span>
  );
}

export function TraumaBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-warning-soft px-2.5 py-1 text-xs font-medium text-warning">
      <ShieldAlert size={12} aria-hidden="true" />
      Trauma-informed
    </span>
  );
}

export function AiBadge({ label = "AI-generated" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-ai-soft px-2.5 py-1 text-xs font-medium text-ai-foreground">
      <Sparkles size={12} aria-hidden="true" />
      {label}
    </span>
  );
}

export function PillarBadge({ pillar }: { pillar: LsefPillar }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/8 px-2.5 py-1 text-xs font-medium text-primary">
      LSEF · {pillar}
    </span>
  );
}
