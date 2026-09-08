import {
  isMultilingual,
  hasTrauma,
  SUPPORT_CATEGORY_LABEL,
  type Student,
} from "@/lib/demo-data";
import { StudentAvatar } from "./StudentAvatar";
import { LanguageBadge, SupportLevelBadge, TraumaBadge } from "./Badges";

export function StudentCard({
  student,
  onClick,
}: {
  student: Student;
  onClick: (student: Student) => void;
}) {
  const p = student.profile;
  return (
    <button
      type="button"
      onClick={() => onClick(student)}
      className="group flex w-full flex-col gap-4 rounded-xl bg-card p-5 text-left shadow-warm-sm transition-shadow hover:shadow-warm-md"
    >
      <div className="flex items-start gap-3">
        <StudentAvatar student={student} />
        <div className="min-w-0">
          <p className="truncate font-semibold text-foreground group-hover:text-primary">
            {student.preferredName} {student.lastName}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {SUPPORT_CATEGORY_LABEL[p.supportCategory] ?? p.supportCategory}
            {p.primaryNeed ? ` · ${p.primaryNeed}` : ""}
          </p>
        </div>
      </div>
      <p className="line-clamp-2 text-sm text-muted-foreground">{p.functionalDescription}</p>
      <div className="flex flex-wrap gap-2">
        <SupportLevelBadge level={p.supportLevel} />
        {isMultilingual(student) && <LanguageBadge language={p.homeLanguage} />}
        {hasTrauma(student) && <TraumaBadge />}
      </div>
    </button>
  );
}
