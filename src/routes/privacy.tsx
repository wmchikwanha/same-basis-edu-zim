import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { brand, footerText } from "@/lib/brand";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | SameBasis Zimbabwe" },
      {
        name: "description",
        content:
          "How SameBasis Zimbabwe handles teacher accounts, learner information, AI processing and school administrator access, and the rights you keep over your data.",
      },
      { property: "og:title", content: "Privacy Policy | SameBasis Zimbabwe" },
      {
        property: "og:description",
        content:
          "What we store, what we never store, how AI processing works and how school administrators are limited to account management only.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPage,
});

const sections = [
  {
    title: "Who this policy is for",
    body: [
      `${brand.name} is an inclusive-teaching decision support tool for Zimbabwean classrooms. This policy covers teachers, school administrators and anyone evaluating the trial.`,
      "During the trial, all learner profiles supplied with the product are synthetic. You should never enter real, identifying learner information.",
    ],
  },
  {
    title: "What we store",
    body: [
      "Your account email address and password, held by our authentication provider. Passwords are stored only as salted hashes and are never visible to us or to your school administrator.",
      "Your profile: name, position, school name and type, province, phase, term dates and assessment context.",
      "Your classroom content: classes, learner profiles you create or import, curriculum topics, generated adjustments, family messages and support-evidence records.",
      "An activity record of when AI outputs were generated, edited, regenerated, accepted or exported, so you can demonstrate the evidence process.",
    ],
  },
  {
    title: "What we never store",
    body: [
      "We do not store payment details, biometric data, national identity numbers or medical records.",
      "We do not sell data, and we do not use your classroom content to train AI models.",
    ],
  },
  {
    title: "How AI processing works",
    body: [
      "AI is used only when you press Generate in the Lesson Planner, Crisis Guidance or Family Messages — never in the background.",
      "Only the minimum context needed for that request is sent: the learner's support needs, home language, cultural and wellbeing notes, and the lesson topic. Full names and contact details are not sent.",
      "Output is a draft suggestion, not a professional judgement. Nothing becomes support evidence until you review and implement it.",
      "You give AI processing consent when you create your account, and you can withdraw it at any time in Settings.",
    ],
  },
  {
    title: "School administrator access",
    body: [
      "A school administrator account can create teacher accounts, reset a teacher's password and remove an account they created.",
      "A school administrator cannot see a teacher's classes, learner profiles, generated adjustments or support evidence. Those records stay private to the teacher who owns them, enforced by database-level access rules — not just by what the screen shows.",
      "Removing a teacher account permanently deletes that teacher's classroom records.",
    ],
  },
  {
    title: "Access, correction and deletion",
    body: [
      "You can edit your profile and school details at any time in Settings, and export your evidence records as CSV or print.",
      "You can reset your trial workspace from Settings, which deletes your classroom content and restores the sample classes.",
      `To request deletion of your account, contact ${brand.developerEmail}.`,
    ],
  },
  {
    title: "Legal context",
    body: [
      "SameBasis is designed for use in Zimbabwe and is intended to support, not replace, the professional judgement of qualified teachers and learner-support staff.",
      "Corporal punishment, restraint and seclusion are never suggested or supported by this product.",
      `Questions about this policy: ${brand.developerFullName}, ${brand.developerEmail}.`,
    ],
  },
];

function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-border/70 px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-foreground"
          >
            <ArrowLeft size={16} aria-hidden="true" /> {brand.name}
          </Link>
          <Link
            to="/auth"
            className="inline-flex min-h-[44px] items-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground"
          >
            Sign in
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6">
        <p className="inline-flex items-center gap-2 rounded-full bg-secondary/60 px-3 py-1 text-xs font-medium text-foreground">
          <ShieldCheck size={14} aria-hidden="true" /> Trial privacy policy
        </p>
        <h1 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">Privacy policy</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Last updated {new Date(brand.copyrightYear, 0, 1).toLocaleDateString("en-ZW", {
            month: "long",
            year: "numeric",
          })}
        </p>

        <div className="mt-8 flex flex-col gap-8">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-lg font-semibold text-foreground">{section.title}</h2>
              <div className="mt-2 flex flex-col gap-3">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-relaxed text-foreground/85">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      <footer className="border-t border-border/70 px-4 py-6 text-center text-xs text-muted-foreground">
        {footerText}
      </footer>
    </div>
  );
}
