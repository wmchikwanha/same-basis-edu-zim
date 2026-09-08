import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import {
  KeyRound,
  Loader2,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/AppShell";
import { useAppState } from "@/lib/app-state";
import { useStaffRole } from "@/lib/use-role";
import {
  createTeacher,
  listTeachers,
  removeTeacher,
  setTeacherPassword,
  type ManagedTeacher,
} from "@/lib/admin.functions";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "School Admin — Manage Teacher Accounts | SameBasis Zimbabwe" },
      {
        name: "description",
        content:
          "Create and manage teacher accounts for your school, reset passwords and see who has accepted the AI processing terms.",
      },
      { property: "og:title", content: "School Admin — Manage Teacher Accounts | SameBasis Zimbabwe" },
      {
        property: "og:description",
        content: "A school administrator view for creating teacher accounts and managing access.",
      },
    ],
  }),
  component: AdminPage,
});

function randomPassword() {
  const words = ["Mvura", "Rungano", "Chimanda", "Nyanga", "Tsime", "Gungwa"];
  const word = words[Math.floor(Math.random() * words.length)];
  return `${word}${Math.floor(1000 + Math.random() * 9000)}!zw`;
}

function AdminPage() {
  const { profile } = useAppState();
  const { isSchoolAdmin, loading: roleLoading } = useStaffRole();

  const [teachers, setTeachers] = useState<ManagedTeacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(randomPassword);
  const [role, setRole] = useState("Classroom Teacher");

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      setTeachers(await listTeachers());
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (roleLoading) return;
    if (!isSchoolAdmin) {
      setLoading(false);
      return;
    }
    void refresh();
  }, [isSchoolAdmin, roleLoading, refresh]);

  async function onCreate(event: React.FormEvent) {
    event.preventDefault();
    if (!fullName.trim() || !email.trim() || password.length < 8) {
      toast.error("Add a name, an email address and a password of at least 8 characters.");
      return;
    }
    setBusy(true);
    try {
      await createTeacher({
        data: { fullName: fullName.trim(), email: email.trim(), password, role },
      });
      toast.success(`${fullName.trim()} can now sign in with ${email.trim()}.`);
      setFullName("");
      setEmail("");
      setPassword(randomPassword());
      await refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not create that account.");
    } finally {
      setBusy(false);
    }
  }

  async function onReset(teacher: ManagedTeacher) {
    const next = randomPassword();
    setBusy(true);
    try {
      await setTeacherPassword({ data: { teacherId: teacher.id, password: next } });
      toast.success(`New password for ${teacher.fullName}: ${next}`, { duration: 20000 });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not reset that password.");
    } finally {
      setBusy(false);
    }
  }

  async function onRemove(teacher: ManagedTeacher) {
    if (
      !window.confirm(
        `Remove ${teacher.fullName}? Their account and everything in their classroom is deleted permanently.`,
      )
    )
      return;
    setBusy(true);
    try {
      await removeTeacher({ data: { teacherId: teacher.id } });
      toast.success(`${teacher.fullName} was removed.`);
      await refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not remove that account.");
    } finally {
      setBusy(false);
    }
  }

  if (!roleLoading && !isSchoolAdmin) {
    return (
      <AppShell
        title="School admin"
        description="This area is for school administrator accounts."
      >
        <div className="rounded-xl border border-border bg-card p-6 shadow-warm-sm">
          <p className="text-sm text-foreground">
            Your account is set up as a teacher, so there is nothing to manage here. A school
            administrator account creates and manages the teacher accounts at your school.
          </p>
          <Link
            to="/dashboard"
            className="mt-4 inline-flex min-h-[44px] items-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground"
          >
            Back to my classroom
          </Link>
        </div>
      </AppShell>
    );
  }

  const consented = teachers.filter((t) => t.aiConsent).length;
  const active = teachers.filter((t) => t.lastSignInAt).length;

  return (
    <AppShell
      title="School admin"
      description={`Create and manage teacher accounts for ${profile?.schoolName ?? "your school"}.`}
      action={
        <button
          onClick={() => void refresh()}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-input bg-background px-4 text-sm font-medium hover:bg-muted"
        >
          <RefreshCw size={16} aria-hidden="true" /> Refresh
        </button>
      }
    >
      <div className="grid gap-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Teacher accounts", value: teachers.length, icon: Users },
            { label: "Signed in at least once", value: active, icon: ShieldCheck },
            { label: "Accepted AI terms", value: consented, icon: ShieldCheck },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="rounded-xl bg-card p-5 shadow-warm-sm">
              <Icon size={18} className="text-primary" aria-hidden="true" />
              <p className="mt-3 text-3xl font-bold text-foreground">{value}</p>
              <p className="text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>

        <section className="rounded-xl bg-card p-6 shadow-warm-sm">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <UserPlus size={18} className="text-primary" aria-hidden="true" /> Add a teacher
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            The teacher can sign in straight away — there is no email to confirm. Share the
            password with them privately and ask them to change it.
          </p>
          <form onSubmit={onCreate} className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-sm font-medium">
              Full name
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Rudo Marufu"
                className="min-h-[44px] rounded-lg border border-input bg-background px-3 text-sm font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium">
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="teacher@mail.com"
                className="min-h-[44px] rounded-lg border border-input bg-background px-3 text-sm font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium">
              Position
              <input
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="min-h-[44px] rounded-lg border border-input bg-background px-3 text-sm font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium">
              Starting password
              <div className="flex gap-2">
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="min-h-[44px] flex-1 rounded-lg border border-input bg-background px-3 text-sm font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <button
                  type="button"
                  onClick={() => setPassword(randomPassword())}
                  className="min-h-[44px] rounded-lg border border-input px-3 text-sm font-medium hover:bg-muted"
                >
                  New
                </button>
              </div>
            </label>
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={busy}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:opacity-60"
              >
                {busy && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
                Create teacher account
              </button>
            </div>
          </form>
        </section>

        <section className="rounded-xl bg-card p-6 shadow-warm-sm">
          <h2 className="text-lg font-semibold text-foreground">Teacher accounts</h2>
          {loading ? (
            <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 size={16} className="animate-spin" aria-hidden="true" /> Loading accounts…
            </p>
          ) : teachers.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">
              No teacher accounts yet. Add the first one above.
            </p>
          ) : (
            <ul className="mt-4 flex flex-col gap-3">
              {teachers.map((teacher) => (
                <li
                  key={teacher.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border p-4"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-foreground">{teacher.fullName}</p>
                    <p className="truncate text-sm text-muted-foreground">
                      {teacher.email} · {teacher.role}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {teacher.lastSignInAt
                        ? `Last signed in ${new Date(teacher.lastSignInAt).toLocaleDateString("en-ZW")}`
                        : "Has not signed in yet"}
                      {teacher.aiConsent ? " · AI terms accepted" : " · AI terms not yet accepted"}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => void onReset(teacher)}
                      disabled={busy}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-input px-3 text-sm font-medium hover:bg-muted disabled:opacity-60"
                    >
                      <KeyRound size={16} aria-hidden="true" /> Reset password
                    </button>
                    <button
                      onClick={() => void onRemove(teacher)}
                      disabled={busy}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-destructive/40 px-3 text-sm font-medium text-destructive hover:bg-destructive/10 disabled:opacity-60"
                    >
                      <Trash2 size={16} aria-hidden="true" /> Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <p className="text-sm text-muted-foreground">
          Teachers keep full privacy over their own classrooms — you manage access only, never
          learner records. See the{" "}
          <Link to="/privacy" className="font-medium text-primary underline-offset-2 hover:underline">
            privacy policy
          </Link>
          .
        </p>
      </div>
    </AppShell>
  );
}
