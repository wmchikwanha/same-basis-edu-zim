import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BookOpen,
  ShieldCheck,
  Sparkles,
  Scale,
  LifeBuoy,
  HeartPulse,
  MessageCircle,
  ClipboardCheck,
  AlertTriangle,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { NATIONAL_POLICE_LINE } from "@/lib/brand";

export const Route = createFileRoute("/_authenticated/help")({
  head: () => ({
    meta: [
      { title: "Help & Info — How SameBasis Works" },
      {
        name: "description",
        content:
          "How SameBasis generates reasonable adjustments, calm-down guidance and family messages, what the four Learner Support Evidence Framework pillars mean, and how teacher judgement, privacy and Zimbabwean legal obligations are protected.",
      },
      { property: "og:title", content: "Help & Info — How SameBasis Works" },
      {
        property: "og:description",
        content:
          "How SameBasis generates reasonable adjustments, calm-down guidance and family messages, what the four Learner Support Evidence Framework pillars mean, and how teacher judgement, privacy and Zimbabwean legal obligations are protected.",
      },
    ],
  }),
  component: HelpPage,
});

const pillars = [
  {
    name: "Consultation",
    text: "Evidence that the school consulted the learner, their guardians or specialists about the support provided. Family messages you log land here.",
  },
  {
    name: "Adjustment",
    text: "Evidence that personalised adjustments were actually provided in class. Every adjustment you implement in the Lesson Planner lands here.",
  },
  {
    name: "Monitoring",
    text: "Evidence that the impact of the adjustment on participation and learning was observed over time. Calm-down and regulation notes land here.",
  },
  {
    name: "Review",
    text: "Evidence that adjustments were reviewed and changed when they were no longer the right fit. Add these manually from the Evidence Log.",
  },
];

const levels = [
  { name: "Level 1 — Differentiated teaching", text: "Adjustments made within everyday quality teaching for the whole class." },
  { name: "Level 2 — Supplementary adjustment", text: "Adjustments at specific times, supplementary to the usual class programme." },
  { name: "Level 3 — Substantial adjustment", text: "Frequent, substantial adjustments with considerable adult support." },
  { name: "Level 4 — Extensive individualised support", text: "Extensive, highly individualised support planned with the school and specialists." },
];

const faqs = [
  {
    q: "Does SameBasis decide anything for me?",
    a: "No. SameBasis suggests. You are the professional in the room and every suggestion is editable, declinable and never logged as evidence unless you implement it.",
  },
  {
    q: "Where do the adjustments come from?",
    a: "Each suggestion is generated against the learner's shared profile, their support level, Universal Design for Learning principles, trauma-informed practice, home-language needs and the ZIMSEC-aligned syllabus content you are teaching.",
  },
  {
    q: "Is this a clinical or diagnostic tool?",
    a: "No. Profiles are teacher-facing summaries of information already shared with the school. SameBasis does not diagnose, assess or store clinical records.",
  },
  {
    q: "Is the crisis guidance a substitute for my school's plan?",
    a: "Never. It supports low-level de-escalation and reflection. Your school's own procedures, the Head or Deputy Head, the school first-aider and, in a true emergency, the national police line 995 always take precedence. Corporal punishment, restraint and seclusion are never suggested and are never acceptable.",
  },
  {
    q: "Can I send a family message straight from SameBasis?",
    a: "No, and that is deliberate. Messages are drafted for you to read, edit and send yourself by WhatsApp, SMS or in person, in your own voice.",
  },
  {
    q: "How does this help when the school reviews learner support?",
    a: "Implemented adjustments are timestamped and tagged by pillar and term, so the evidence you need for the school, the district or a parents' meeting already exists as a by-product of teaching.",
  },
];

function Card({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Scale;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl bg-card p-6 shadow-warm-sm">
      <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
        <Icon size={20} className="text-primary" aria-hidden="true" />
        {title}
      </h2>
      {children}
    </section>
  );
}

function HelpPage() {
  return (
    <AppShell
      title="Help & Info"
      description="What SameBasis is, what it is not, and how the evidence fits together."
    >
      <div className="flex flex-col gap-6">
        <Card icon={Scale} title={'Why "SameBasis"'}>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            The Constitution of Zimbabwe (sections 56, 62, 75 and 83), the Persons with
            Disabilities Act [Chapter 17:01], the Education Act [Chapter 25:04] as amended in 2020,
            the National Disability Policy 2021 and Article 24 of the UN Convention on the Rights
            of Persons with Disabilities all point to the same principle: every learner is entitled
            to participate in education{" "}
            <em className="text-foreground">on the same basis</em> as their peers. Not the same
            activity. Not lowered expectations. The same opportunity to learn, take part and be
            assessed. That principle is the whole product.
          </p>
        </Card>

        <Card icon={BookOpen} title="The four Learner Support Evidence Framework pillars">
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            {pillars.map((p) => (
              <div key={p.name} className="rounded-lg bg-muted/60 p-4">
                <dt className="font-semibold text-foreground">{p.name}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{p.text}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <Card icon={BookOpen} title="The four support levels">
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            {levels.map((l) => (
              <div key={l.name} className="rounded-lg bg-muted/60 p-4">
                <dt className="font-semibold text-foreground">{l.name}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{l.text}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <Card icon={Sparkles} title="How a suggestion is made">
          <ol className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
            {[
              "You choose the class, the syllabus topic and, if you like, the specific activity.",
              "For each selected learner, their functional profile, home language, culture, wellbeing flags, triggers, calming strategies, strengths and goals are combined with the content you are teaching.",
              "A moment-specific adjustment is drafted, along with who else in the room benefits, cultural and trauma considerations, and a one-line rationale.",
              "You implement, modify, save or decline. Only implemented adjustments become evidence.",
            ].map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </Card>

        <Card icon={HeartPulse} title="Using the crisis guidance well">
          <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-sm text-muted-foreground">
            <li>
              It is written for low-level dysregulation, withdrawal and escalation — the moments
              before anything becomes an incident.
            </li>
            <li>
              It always includes what <span className="font-medium text-foreground">not</span> to
              do, because the guardrails matter as much as the steps.
            </li>
            <li>
              It never suggests restraint, seclusion or any restrictive practice, and it never
              suggests public discipline.
            </li>
            <li>
              Corporal punishment, physical restraint, seclusion and any other restrictive practice
              are never suggested and must never be used.
            </li>
            <li>
              Your school's own procedures, the Head or Deputy Head and the school first-aider
              always take precedence. In a true emergency, call the national police line{" "}
              {NATIONAL_POLICE_LINE}.
            </li>
          </ul>
        </Card>

        <Card icon={MessageCircle} title="Talking with families">
          <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-sm text-muted-foreground">
            <li>Messages open with a genuine strength, never a deficit.</li>
            <li>No jargon, no acronyms, no diagnosis, no speculation.</li>
            <li>
              Home language and cultural considerations are flagged, including when the message
              should be delivered in Shona, Ndebele or another home language, and when a guardian is
              living abroad.
            </li>
            <li>
              Nothing is sent from SameBasis. You copy the WhatsApp text or the short SMS version,
              edit it, and send it yourself.
            </li>
          </ul>
        </Card>

        <Card icon={ClipboardCheck} title="Building the evidence pack">
          <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-sm text-muted-foreground">
            <li>Implemented adjustments log automatically against the Adjustment pillar.</li>
            <li>Calm-down notes log against Monitoring; family messages log against Consultation.</li>
            <li>Review notes and offline meetings can be added manually at any time.</li>
            <li>
              Filter by pillar, term or learner, then export to CSV or print for your school's
              learner support records.
            </li>
          </ul>
        </Card>

        <Card icon={ShieldCheck} title="Privacy and professional judgment">
          <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-sm text-muted-foreground">
            <li>
              This trial uses entirely synthetic Zimbabwean learner profiles. No real learner data is
              present. Handling of real learner data is governed by the Cyber and Data Protection
              Act [Chapter 12:07] and POTRAZ guidance.
            </li>
            <li>Nothing is implemented, logged or shared without an explicit teacher action.</li>
            <li>Your workspace is private to your account and is never shared with other teachers.</li>
            <li>
              AI-generated content is marked with an{" "}
              <span className="font-medium text-foreground">AI-generated</span> badge everywhere it
              appears.
            </li>
            <li>Adjustments must be reviewed by a qualified teacher before classroom use.</li>
          </ul>
        </Card>

        <Card icon={AlertTriangle} title="Limitations and disclaimer">
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            SameBasis is a decision <em>support</em> tool. It is not legal advice, medical advice,
            psychological advice or a compliance guarantee. AI-generated text can be wrong,
            incomplete or subtly inappropriate for a particular learner, and it cannot see your
            classroom. Responsibility for what is provided to a learner, and for what is recorded as
            support evidence, rests with the teacher and the school. Always check outputs against
            your school's policies, the learner's plan, and your own professional knowledge of the
            child.
          </p>
        </Card>

        <Card icon={LifeBuoy} title="Common questions">
          <dl className="mt-4 flex flex-col gap-4">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt className="font-medium text-foreground">{f.q}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{f.a}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              to="/planner"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary-light"
            >
              <Sparkles size={18} aria-hidden="true" />
              Try the Lesson Planner
            </Link>
            <Link
              to="/crisis"
              search={{ student: undefined }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border px-5 text-sm font-semibold text-foreground hover:bg-muted"
            >
              <HeartPulse size={18} aria-hidden="true" />
              Calm-down guidance
            </Link>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
