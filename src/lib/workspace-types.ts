import type { TermConfig } from "./term";

export interface TeacherProfile {
  id: string;
  fullName: string;
  schoolName: string;
  schoolType: string;
  province: string;
  role: string;
  phase: string;
  assessmentContext: string;
  termConfig: TermConfig;
  aiConsent: boolean;
  aiConsentAt: string | null;
}
