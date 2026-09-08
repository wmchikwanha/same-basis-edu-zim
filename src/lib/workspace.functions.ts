import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import {
  adjustmentToRow,
  evidenceToRow,
  loadWorkspaceForUser,
  resetWorkspaceForUser,
} from "./workspace.server";
import type { AdjustmentRecord, EvidenceLog } from "./demo-data";
import type { Database } from "@/integrations/supabase/types";

const AdjustmentSchema = z.object({
  id: z.string(),
  studentId: z.string(),
  classId: z.string(),
  curriculumTopicId: z.string(),
  activityDescription: z.string(),
  generatedAdjustment: z.string(),
  udlBenefit: z.string(),
  culturalNote: z.string().nullable(),
  traumaNote: z.string().nullable(),
  rationale: z.string(),
  pillar: z.string(),
  supportLevelAtTime: z.string(),
  teacherAction: z.string().nullable(),
  status: z.string(),
  createdAt: z.string(),
  implementedAt: z.string().nullable(),
});

const EvidenceSchema = z.object({
  id: z.string(),
  adjustmentId: z.string().nullable(),
  studentId: z.string(),
  logDate: z.string(),
  term: z.number(),
  weekNumber: z.number(),
  pillar: z.string(),
  evidenceSummary: z.string(),
  source: z.string(),
  createdAt: z.string(),
});

const TermDatesSchema = z.object({ start: z.string(), end: z.string() });

export const loadWorkspace = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const email = (context.claims.email as string | undefined) ?? "";
    const fallbackName = email ? email.split("@")[0] : "Teacher";
    return loadWorkspaceForUser(context.supabase, context.userId, fallbackName);
  });

export const saveAdjustment = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => AdjustmentSchema.parse(input))
  .handler(async ({ data, context }) => {
    const row = adjustmentToRow(data as unknown as AdjustmentRecord, context.userId);
    const { error } = await context.supabase.from("adjustments").upsert(row);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });

export const saveEvidenceLog = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => EvidenceSchema.parse(input))
  .handler(async ({ data, context }) => {
    const row = evidenceToRow(data as unknown as EvidenceLog, context.userId);
    const { error } = await context.supabase.from("evidence_logs").upsert(row);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });

export const updateProfile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) =>
    z
      .object({
        fullName: z.string().min(1).max(80).optional(),
        schoolName: z.string().min(1).max(120).optional(),
        schoolType: z.string().min(1).max(40).optional(),
        province: z.string().min(1).max(40).optional(),
        role: z.string().min(1).max(60).optional(),
        phase: z.string().min(1).max(40).optional(),
        assessmentContext: z.string().max(600).optional(),
        termConfig: z
          .object({
            term1: TermDatesSchema,
            term2: TermDatesSchema,
            term3: TermDatesSchema,
          })
          .optional(),
        aiConsent: z.boolean().optional(),
      })
      .parse(input),
  )
  .handler(async ({ data, context }) => {
    const patch: Database["public"]["Tables"]["profiles"]["Update"] = {
      updated_at: new Date().toISOString(),
    };
    if (data.fullName !== undefined) patch.full_name = data.fullName;
    if (data.schoolName !== undefined) patch.school_name = data.schoolName;
    if (data.schoolType !== undefined) patch.school_type = data.schoolType;
    if (data.province !== undefined) patch.province = data.province;
    if (data.role !== undefined) patch.role = data.role;
    if (data.phase !== undefined) patch.phase = data.phase;
    if (data.assessmentContext !== undefined) patch.assessment_context = data.assessmentContext;
    if (data.termConfig !== undefined) {
      patch.term_config =
        data.termConfig as unknown as Database["public"]["Tables"]["profiles"]["Update"]["term_config"];
    }
    if (data.aiConsent !== undefined) {
      patch.ai_consent = data.aiConsent;
      patch.ai_consent_at = data.aiConsent ? new Date().toISOString() : null;
    }

    const { data: updated, error } = await context.supabase
      .from("profiles")
      .update(patch)
      .eq("id", context.userId)
      .select()
      .maybeSingle();
    if (error) throw new Error(error.message);

    if (!updated) {
      const email = (context.claims.email as string | undefined) ?? "";
      const { error: insertError } = await context.supabase
        .from("profiles")
        .insert({ id: context.userId, full_name: email ? email.split("@")[0] : "Teacher", ...patch });
      if (insertError) throw new Error(insertError.message);
    }
    return { ok: true as const };
  });

export const resetWorkspace = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await resetWorkspaceForUser(context.supabase, context.userId);
    return { ok: true as const };
  });
