import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import {
  demoClasses,
  demoStudents,
  demoTopicsByClass,
  type AdjustmentRecord,
  type ClassRecord,
  type CurriculumTopic,
  type EvidenceLog,
  type LsefPillar,
  type SchoolPhase,
  type SupportLevel,
  type AdjustmentStatus,
  type Student,
  type StudentProfile,
} from "./demo-data";
import { normaliseTermConfig, termAndWeekFor, type TermConfig } from "./term";
import type { TeacherProfile } from "./workspace-types";

type DB = SupabaseClient<Database>;

export type { TeacherProfile } from "./workspace-types";

export interface WorkspacePayload {
  profile: TeacherProfile;
  classes: ClassRecord[];
  students: Student[];
  topics: CurriculumTopic[];
  adjustments: AdjustmentRecord[];
  evidenceLogs: EvidenceLog[];
}

function isoDaysAgo(days: number): string {
  return new Date(Date.now() - days * 86_400_000).toISOString();
}

/* ---------------------------------------------------------------- mapping */

type Row<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];

function mapClass(row: Row<"classes">): ClassRecord {
  return {
    id: row.id,
    name: row.name,
    phase: (row.phase as SchoolPhase) ?? "Secondary",
    gradeOrForm: row.grade_or_form ?? "",
    learningArea: row.learning_area,
    mediumOfInstruction: row.medium_of_instruction ?? "English",
  };
}

function mapStudent(row: Row<"students">): Student {
  return {
    id: row.id,
    classId: row.class_id,
    firstName: row.first_name,
    lastName: row.last_name,
    preferredName: row.preferred_name,
    profile: row.profile as unknown as StudentProfile,
  };
}

function mapTopic(row: Row<"curriculum_topics">): CurriculumTopic {
  return {
    id: row.id,
    classId: row.class_id ?? null,
    learningArea: row.learning_area,
    phase: (row.phase as SchoolPhase) ?? "Secondary",
    gradeOrForm: row.grade_or_form ?? "",
    topic: row.topic,
    strand: row.strand,
    description: row.description,
  };
}

function mapAdjustment(row: Row<"adjustments">): AdjustmentRecord {
  return {
    id: row.id,
    studentId: row.student_id,
    classId: row.class_id ?? "",
    curriculumTopicId: row.curriculum_topic_id ?? "",
    activityDescription: row.activity_description,
    generatedAdjustment: row.generated_adjustment,
    udlBenefit: row.udl_benefit,
    culturalNote: row.cultural_note,
    traumaNote: row.trauma_note,
    rationale: row.rationale,
    pillar: row.pillar as LsefPillar,
    supportLevelAtTime: row.support_level_at_time as SupportLevel,
    teacherAction: row.teacher_action,
    status: row.status as AdjustmentStatus,
    createdAt: row.created_at,
    implementedAt: row.implemented_at,
  };
}

function mapEvidence(row: Row<"evidence_logs">): EvidenceLog {
  return {
    id: row.id,
    adjustmentId: row.adjustment_id,
    studentId: row.student_id,
    logDate: row.log_date,
    term: row.term ?? 1,
    weekNumber: row.week_number,
    pillar: row.pillar as LsefPillar,
    evidenceSummary: row.evidence_summary,
    source: row.source as EvidenceLog["source"],
    createdAt: row.created_at,
  };
}

export function adjustmentToRow(record: AdjustmentRecord, userId: string) {
  return {
    id: record.id,
    user_id: userId,
    student_id: record.studentId,
    class_id: record.classId || null,
    curriculum_topic_id: record.curriculumTopicId || null,
    activity_description: record.activityDescription,
    generated_adjustment: record.generatedAdjustment,
    udl_benefit: record.udlBenefit,
    cultural_note: record.culturalNote,
    trauma_note: record.traumaNote,
    rationale: record.rationale,
    pillar: record.pillar,
    support_level_at_time: record.supportLevelAtTime,
    teacher_action: record.teacherAction,
    status: record.status,
    created_at: record.createdAt,
    implemented_at: record.implementedAt,
  };
}

export function evidenceToRow(log: EvidenceLog, userId: string) {
  return {
    id: log.id,
    user_id: userId,
    adjustment_id: log.adjustmentId,
    student_id: log.studentId,
    log_date: log.logDate,
    term: log.term,
    week_number: log.weekNumber,
    pillar: log.pillar,
    evidence_summary: log.evidenceSummary,
    source: log.source,
    created_at: log.createdAt,
  };
}

/* ---------------------------------------------------------------- seeding */

const SEED_EVIDENCE: Array<{
  student: string;
  daysAgo: number;
  pillar: LsefPillar;
  source: EvidenceLog["source"];
  summary: string;
}> = [
  {
    student: "Tendai",
    daysAgo: 19,
    pillar: "Consultation",
    source: "teacher-recorded",
    summary:
      "WhatsApp voice-note exchange with Amai Moyo in chiShona. Agreed to use the same picture routine card at home and at school, and that mornings are the best time to call.",
  },
  {
    student: "Tendai",
    daysAgo: 12,
    pillar: "Adjustment",
    source: "teacher-recorded",
    summary:
      "Gave instructions one step at a time with a picture card, and used the transition song before pack-away. Tendai completed both steps without a reminder.",
  },
  {
    student: "Rutendo",
    daysAgo: 17,
    pillar: "Adjustment",
    source: "teacher-recorded",
    summary:
      "Enlarged, high-contrast shape cards placed directly in front of her and spectacles worn for the whole table activity. She sorted all eight shapes correctly.",
  },
  {
    student: "Nokuthula",
    daysAgo: 15,
    pillar: "Adjustment",
    source: "teacher-recorded",
    summary:
      "Faced the class for every instruction and wrote the four key words on the board before starting. Nokuthula repeated the task back accurately without prompting.",
  },
  {
    student: "Nokuthula",
    daysAgo: 6,
    pillar: "Monitoring",
    source: "teacher-recorded",
    summary:
      "Tracked instruction-following across the week: 9 of 10 tasks started correctly, up from 5 of 10 in Week 2.",
  },
  {
    student: "Taku",
    daysAgo: 13,
    pillar: "Adjustment",
    source: "teacher-recorded",
    summary:
      "Numbered step card on the desk for the measuring task and the equipment-monitor job. Taku finished all four steps and helped pack away.",
  },
  {
    student: "Anesu",
    daysAgo: 10,
    pillar: "Adjustment",
    source: "teacher-recorded",
    summary:
      "Set up a seated station at a workable height before the lesson and gave Anesu the recorder role. She took part in the full practical and drew the group's labelled diagram.",
  },
  {
    student: "Maano",
    daysAgo: 8,
    pillar: "Consultation",
    source: "teacher-recorded",
    summary:
      "Voice call with Maano's uncle, with a Tonga-speaking colleague on the line. Agreed to send key words home before each new topic.",
  },
  {
    student: "Kuda",
    daysAgo: 5,
    pillar: "Monitoring",
    source: "teacher-recorded",
    summary:
      "Two timetable changes were flagged to Kuda in advance this week. She stayed in the room on both days and used the quiet signal once.",
  },
  {
    student: "Thandi",
    daysAgo: 3,
    pillar: "Review",
    source: "teacher-recorded",
    summary:
      "Reviewed the reading support with the learner-support teacher. Keeping advance copies of texts and the oral response option for the rest of the term.",
  },
];

async function seedWorkspace(
  supabase: DB,
  userId: string,
  termConfig: TermConfig,
): Promise<void> {
  const { data: classRows, error: classError } = await supabase
    .from("classes")
    .insert(
      demoClasses.map((c) => ({
        user_id: userId,
        name: c.name,
        phase: c.phase,
        grade_or_form: c.gradeOrForm,
        learning_area: c.learningArea,
        medium_of_instruction: c.mediumOfInstruction,
      })),
    )
    .select();
  if (classError || !classRows) throw classError ?? new Error("Could not create the classes");

  const classIdByName = new Map(classRows.map((row) => [row.name, row.id]));
  const seedClassId = (seedId: string) =>
    classIdByName.get(demoClasses.find((c) => c.id === seedId)?.name ?? "") ?? null;

  const { data: studentRows, error: studentError } = await supabase
    .from("students")
    .insert(
      demoStudents.map((s, i) => ({
        user_id: userId,
        class_id: seedClassId(s.classId)!,
        first_name: s.firstName,
        last_name: s.lastName,
        preferred_name: s.preferredName,
        profile:
          s.profile as unknown as Database["public"]["Tables"]["students"]["Insert"]["profile"],
        sort_order: i,
      })),
    )
    .select();
  if (studentError || !studentRows) throw studentError ?? new Error("Could not add learners");

  const topicInserts = Object.entries(demoTopicsByClass).flatMap(([seedId, topics]) =>
    topics.map((t, i) => ({
      user_id: userId,
      class_id: seedClassId(seedId),
      learning_area: t.learningArea,
      phase: t.phase,
      grade_or_form: t.gradeOrForm,
      topic: t.topic,
      strand: t.strand,
      description: t.description,
      sort_order: i,
    })),
  );
  const { data: topicRows, error: topicError } = await supabase
    .from("curriculum_topics")
    .insert(topicInserts)
    .select();
  if (topicError) throw topicError;

  const byName = new Map(studentRows.map((row) => [row.preferred_name, row.id]));

  const logs = SEED_EVIDENCE.flatMap((entry) => {
    const studentId = byName.get(entry.student);
    if (!studentId) return [];
    const created = isoDaysAgo(entry.daysAgo);
    const { term, week } = termAndWeekFor(new Date(created), termConfig);
    return [
      {
        user_id: userId,
        student_id: studentId,
        adjustment_id: null,
        log_date: created.slice(0, 10),
        term,
        week_number: week,
        pillar: entry.pillar,
        evidence_summary: entry.summary,
        source: entry.source,
        created_at: created,
      },
    ];
  });
  if (logs.length) {
    const { error } = await supabase.from("evidence_logs").insert(logs);
    if (error) throw error;
  }

  const formTwoId = seedClassId("class-form-2-blue");
  const formTwoTopic =
    topicRows?.find((t) => t.class_id === formTwoId)?.id ?? topicRows?.[0]?.id ?? null;
  const gradeFiveId = seedClassId("class-grade-5-ruby");
  const gradeFiveTopic = topicRows?.find((t) => t.class_id === gradeFiveId)?.id ?? null;

  const anesu = byName.get("Anesu");
  const taku = byName.get("Taku");

  const seedAdjustments = [
    anesu && {
      user_id: userId,
      student_id: anesu,
      class_id: formTwoId,
      curriculum_topic_id: formTwoTopic,
      activity_description: "Group practical: separating a mixture of sand, salt and water.",
      generated_adjustment:
        "Consider setting up Anesu's station at a seated working height before the class arrives, with the filter funnel and beakers within arm's reach, and give her the recorder and diagram role for the group. You might try clearing one clear path to the bench so she moves into the group rather than working at the edge of it.",
      udl_benefit:
        "A prepared station and a named role also help learners who arrive late, learners who find open-ended group work hard to enter, and learners who work more accurately with a defined job.",
      cultural_note: "No specific cultural note for this lesson.",
      trauma_note: "No specific trauma note for this lesson.",
      rationale:
        "The recorded barrier is bench height and reach, not understanding, so changing the physical setup keeps the full practical expectation in place.",
      pillar: "Adjustment",
      support_level_at_time: "Level 4",
      teacher_action: null,
      status: "implemented",
      created_at: isoDaysAgo(10),
      implemented_at: isoDaysAgo(10),
    },
    taku && {
      user_id: userId,
      student_id: taku,
      class_id: gradeFiveId,
      curriculum_topic_id: gradeFiveTopic,
      activity_description: "Measuring the length and mass of classroom objects in groups.",
      generated_adjustment:
        "Consider writing the method as four numbered steps on a card taped to Taku's desk, and giving him the equipment-monitor job so the task stays physical. You might try a quick check-in after step two rather than a reminder at the end.",
      udl_benefit:
        "Written, numbered steps beside the task also support learners who are learning through English, learners who miss spoken instructions, and anyone returning after an absence.",
      cultural_note: "No specific cultural note for this lesson.",
      trauma_note: "No specific trauma note for this lesson.",
      rationale:
        "Multi-step spoken instruction is the recorded barrier, so converting it into short written steps with a movement role targets exactly that.",
      pillar: "Adjustment",
      support_level_at_time: "Level 2",
      teacher_action: null,
      status: "implemented",
      created_at: isoDaysAgo(13),
      implemented_at: isoDaysAgo(13),
    },
  ].filter(Boolean) as Database["public"]["Tables"]["adjustments"]["Insert"][];

  if (seedAdjustments.length) {
    const { error } = await supabase.from("adjustments").insert(seedAdjustments);
    if (error) throw error;
  }
}

/* ---------------------------------------------------------------- loading */

export function mapProfile(row: Row<"profiles">): TeacherProfile {
  return {
    id: row.id,
    fullName: row.full_name,
    schoolName: row.school_name,
    schoolType: row.school_type ?? "Government",
    province: row.province ?? "Harare",
    role: row.role,
    phase: row.phase ?? "Secondary",
    assessmentContext: row.assessment_context,
    termConfig: normaliseTermConfig(row.term_config),
    aiConsent: row.ai_consent,
    aiConsentAt: row.ai_consent_at,
  };
}

async function ensureProfile(
  supabase: DB,
  userId: string,
  fallbackName: string,
): Promise<TeacherProfile> {
  const { data } = await supabase.from("profiles").select("*").eq("id", userId).maybeSingle();
  if (data) return mapProfile(data);
  const { data: created, error } = await supabase
    .from("profiles")
    .insert({ id: userId, full_name: fallbackName })
    .select()
    .single();
  if (error || !created) throw error ?? new Error("Could not create your profile");
  return mapProfile(created);
}

export async function loadWorkspaceForUser(
  supabase: DB,
  userId: string,
  fallbackName: string,
): Promise<WorkspacePayload> {
  const profile = await ensureProfile(supabase, userId, fallbackName);

  const { data: existingClasses } = await supabase
    .from("classes")
    .select("*")
    .order("created_at", { ascending: true });

  if (!existingClasses || existingClasses.length === 0) {
    await seedWorkspace(supabase, userId, profile.termConfig);
  }

  const [classes, students, topics, adjustments, evidenceLogs] = await Promise.all([
    supabase.from("classes").select("*").order("created_at", { ascending: true }),
    supabase.from("students").select("*").order("sort_order", { ascending: true }),
    supabase.from("curriculum_topics").select("*").order("sort_order", { ascending: true }),
    supabase.from("adjustments").select("*").order("created_at", { ascending: false }),
    supabase.from("evidence_logs").select("*").order("created_at", { ascending: false }),
  ]);

  return {
    profile,
    classes: (classes.data ?? []).map(mapClass),
    students: (students.data ?? []).map(mapStudent),
    topics: (topics.data ?? []).map(mapTopic),
    adjustments: (adjustments.data ?? []).map(mapAdjustment),
    evidenceLogs: (evidenceLogs.data ?? []).map(mapEvidence),
  };
}

export async function resetWorkspaceForUser(supabase: DB, userId: string): Promise<void> {
  const { data: profileRow } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();
  const termConfig = normaliseTermConfig(profileRow?.term_config);

  await supabase.from("evidence_logs").delete().eq("user_id", userId);
  await supabase.from("adjustments").delete().eq("user_id", userId);
  await supabase.from("students").delete().eq("user_id", userId);
  await supabase.from("curriculum_topics").delete().eq("user_id", userId);
  await supabase.from("classes").delete().eq("user_id", userId);
  await seedWorkspace(supabase, userId, termConfig);
}
