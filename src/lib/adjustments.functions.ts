import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { ADJUSTMENT_SYSTEM_PROMPT, buildAdjustmentPrompt } from "./ai-gateway.server";
import { runStructured } from "./ai-run.server";

const AdjustmentInput = z.object({
  learnerName: z.string(),
  gradeOrForm: z.string(),
  supportCategory: z.string(),
  supportLevel: z.string(),
  functionalDescription: z.string(),
  culturalBackground: z.string().nullable(),
  homeLanguage: z.string().nullable(),
  languageOfLearningProficiency: z.string().nullable(),
  traumaFlags: z.string().nullable(),
  knownTriggers: z.string().nullable(),
  calmingStrategies: z.string().nullable(),
  strengths: z.string().nullable(),
  supportGoals: z.string().nullable(),
  assistiveAids: z.string().nullable(),
  learningArea: z.string(),
  topic: z.string(),
  topicDescription: z.string(),
  activityDescription: z.string(),
  mediumOfInstruction: z.string(),
  teachingContext: z.string(),
});

const AdjustmentOutput = z.object({
  adjustment: z.string(),
  udl_benefit: z.string(),
  cultural_note: z.string(),
  trauma_note: z.string(),
  rationale: z.string(),
});

export const generateAdjustment = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => AdjustmentInput.parse(input))
  .handler(async ({ data }) =>
    runStructured(
      AdjustmentOutput,
      ADJUSTMENT_SYSTEM_PROMPT,
      buildAdjustmentPrompt(data),
      "generateAdjustment",
    ),
  );
