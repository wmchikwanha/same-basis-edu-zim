/**
 * Single source of truth for product branding. Rename the product here and it
 * updates everywhere: sidebar, page titles, footer, help copy.
 */
export const brand = {
  name: "SameBasis",
  country: "Zimbabwe",
  tagline: "Every learner. Same basis for learning.",
  positioning:
    "Inclusive teaching decision support for mainstream Zimbabwean classrooms — disability, home language, culture and curriculum in one view.",
  developer: "Walter C",
  developerFullName: "Walter Chikwanha",
  developerEmail: "wmchikwanha@gmail.com",
  copyrightYear: 2026,
} as const;

export const footerText = `${brand.name} ${brand.country} | Developed by ${brand.developer} | © ${brand.copyrightYear} All Rights Reserved`;

/** National emergency line used on the crisis safety banner. */
export const NATIONAL_POLICE_LINE = "995";

/** Demo persona shown in the top bar before the teacher edits their profile. */
export const demoUser = {
  fullName: "Teacher Testing",
  firstName: "Teacher",
  schoolName: "Chikomo Secondary School",
  province: "Harare",
  role: "Classroom Teacher",
  initials: "TT",
} as const;
