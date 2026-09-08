import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { normaliseTermConfig, termAndWeekFor } from "./term";

const ClassRow = z.object({
  name: z.string().min(1).max(120),
  phase: z.string().max(40).default("Secondary"),
  gradeOrForm: z.string().min(1).max(40),
  learningArea: z.string().min(1).max(80),
  mediumOfInstruction: z.string().max(60).default("English"),
});

const StudentRow = z.object({
  className: z.string().min(1).max(120),
  firstName: z.string().min(1).max(80),
  lastName: z.string().min(1).max(80),
  preferredName: z.string().max(80).default(""),
  supportCategory: z.string().max(40).default("Cognitive"),
  supportLevel: z.string().max(40).default("Level 2"),
  primaryNeed: z.string().max(200).default(""),
  functionalDescription: z.string().max(1200).default(""),
  homeLanguage: z.string().max(60).default("English"),
  languageOfLearningProficiency: z.string().max(60).default(""),
  culturalBackground: z.string().max(200).default(""),
  totemClan: z.string().max(80).default(""),
  homeProvince: z.string().max(60).default(""),
  guardianName: z.string().max(120).default(""),
  guardianRelationship: z.string().max(60).default(""),
  guardianContact: z.string().max(60).default(""),
  preferredContactChannel: z.string().max(40).default("WhatsApp"),
  guardianAbroad: z.string().max(10).default(""),
  vulnerabilityFlags: z.string().max(600).default(""),
  knownTriggers: z.string().max(600).default(""),
  calmingStrategies: z.string().max(600).default(""),
  assistiveAids: z.string().max(400).default(""),
  strengths: z.string().max(600).default(""),
  supportGoals: z.string().max(600).default(""),
});

const EvidenceRow = z.object({
  studentName: z.string().min(1).max(120),
  logDate: z.string().min(8).max(10),
  pillar: z.string().max(40).default("Adjustment"),
  evidenceSummary: z.string().min(1).max(1000),
  source: z.string().max(40).default("teacher-recorded"),
});

const ImportSchema = z.object({
  classes: z.array(ClassRow).max(50).default([]),
  students: z.array(StudentRow).max(300).default([]),
  evidence: z.array(EvidenceRow).max(500).default([]),
});

const orBlank = (value: string) => (value.trim() ? value.trim() : null);

export const importWorkspaceData = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => ImportSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const errors: string[] = [];
    let classesAdded = 0;
    let studentsAdded = 0;
    let evidenceAdded = 0;

    // --- classes ---------------------------------------------------------
    const { data: existingClasses } = await supabase
      .from("classes")
      .select("id, name")
      .eq("user_id", userId);
    const classByName = new Map(
      (existingClasses ?? []).map((c) => [c.name.trim().toLowerCase(), c.id]),
    );

    for (const row of data.classes) {
      const key = row.name.trim().toLowerCase();
      if (classByName.has(key)) {
        errors.push(`Class "${row.name}" already exists — skipped.`);
        continue;
      }
      const { data: created, error } = await supabase
        .from("classes")
        .insert({
          user_id: userId,
          name: row.name.trim(),
          phase: row.phase.trim() || "Secondary",
          grade_or_form: row.gradeOrForm.trim(),
          learning_area: row.learningArea.trim(),
          medium_of_instruction: row.mediumOfInstruction.trim() || "English",
        })
        .select("id, name")
        .single();
      if (error || !created) {
        errors.push(`Class "${row.name}" could not be saved.`);
        continue;
      }
      classByName.set(key, created.id);
      classesAdded += 1;
    }

    // --- students --------------------------------------------------------
    const { data: existingStudents } = await supabase
      .from("students")
      .select("id, preferred_name, first_name, sort_order")
      .eq("user_id", userId);
    const studentByName = new Map<string, string>();
    for (const s of existingStudents ?? []) {
      studentByName.set(s.preferred_name.trim().toLowerCase(), s.id);
      studentByName.set(s.first_name.trim().toLowerCase(), s.id);
    }
    let sortOrder = (existingStudents ?? []).length;

    for (const row of data.students) {
      const classId = classByName.get(row.className.trim().toLowerCase());
      if (!classId) {
        errors.push(`${row.firstName}: class "${row.className}" not found — skipped.`);
        continue;
      }
      const preferred = row.preferredName.trim() || row.firstName.trim();
      const { data: created, error } = await supabase
        .from("students")
        .insert({
          user_id: userId,
          class_id: classId,
          first_name: row.firstName.trim(),
          last_name: row.lastName.trim(),
          preferred_name: preferred,
          sort_order: sortOrder++,
          profile: {
            supportCategory: row.supportCategory.trim() || "Cognitive",
            supportLevel: row.supportLevel.trim() || "Level 2",
            primaryNeed: orBlank(row.primaryNeed),
            functionalDescription: row.functionalDescription.trim(),
            homeLanguage: row.homeLanguage.trim() || "English",
            languageOfLearningProficiency: orBlank(row.languageOfLearningProficiency),
            culturalBackground: orBlank(row.culturalBackground),
            totemClan: orBlank(row.totemClan),
            homeProvince: orBlank(row.homeProvince),
            guardianName: orBlank(row.guardianName),
            guardianRelationship: orBlank(row.guardianRelationship),
            guardianContact: orBlank(row.guardianContact),
            preferredContactChannel: row.preferredContactChannel.trim() || "WhatsApp",
            guardianAbroad: /^(y|yes|true|1)$/i.test(row.guardianAbroad.trim()),
            vulnerabilityFlags: orBlank(row.vulnerabilityFlags),
            knownTriggers: orBlank(row.knownTriggers),
            calmingStrategies: orBlank(row.calmingStrategies),
            assistiveAids: orBlank(row.assistiveAids),
            strengths: orBlank(row.strengths),
            supportGoals: orBlank(row.supportGoals),
          },
        })
        .select("id")
        .single();
      if (error || !created) {
        errors.push(`${row.firstName} could not be saved.`);
        continue;
      }
      studentByName.set(preferred.toLowerCase(), created.id);
      studentsAdded += 1;
    }

    const { data: profileRow } = await supabase
      .from("profiles")
      .select("term_config")
      .eq("id", userId)
      .maybeSingle();
    const termConfig = normaliseTermConfig(profileRow?.term_config);

    // --- evidence --------------------------------------------------------
    for (const row of data.evidence) {
      const studentId = studentByName.get(row.studentName.trim().toLowerCase());
      if (!studentId) {
        errors.push(`Evidence for "${row.studentName}": no matching learner — skipped.`);
        continue;
      }
      const date = new Date(row.logDate);
      if (Number.isNaN(date.getTime())) {
        errors.push(`Evidence for "${row.studentName}": date "${row.logDate}" not understood.`);
        continue;
      }
      const { error } = await supabase.from("evidence_logs").insert({
        user_id: userId,
        student_id: studentId,
        log_date: date.toISOString().slice(0, 10),
        term: termAndWeekFor(date, termConfig).term,
        week_number: termAndWeekFor(date, termConfig).week,
        pillar: row.pillar.trim() || "Adjustment",
        evidence_summary: row.evidenceSummary.trim(),
        source: row.source.trim() || "teacher-recorded",
      });
      if (error) {
        errors.push(`Evidence for "${row.studentName}" could not be saved.`);
        continue;
      }
      evidenceAdded += 1;
    }

    await supabase.from("ai_activity_events").insert({
      user_id: userId,
      event_type: "imported",
      surface: "import",
      summary: `Imported ${classesAdded} classes, ${studentsAdded} learners, ${evidenceAdded} evidence entries${
        errors.length ? ` (${errors.length} rows skipped)` : ""
      }.`,
      success: errors.length === 0,
    });

    return { classesAdded, studentsAdded, evidenceAdded, errors: errors.slice(0, 25) };
  });
