/* ------------------------------------------------------------------ types */

export type SupportCategory = "Cognitive" | "Social-Emotional" | "Physical" | "Sensory";
export type SupportLevel = "Level 1" | "Level 2" | "Level 3" | "Level 4";
export type LsefPillar = "Consultation" | "Adjustment" | "Monitoring" | "Review";
export type SchoolPhase = "ECD" | "Junior" | "Secondary";
export type AdjustmentStatus = "suggested" | "modified" | "implemented" | "declined" | "saved";

export const SUPPORT_LEVELS: SupportLevel[] = ["Level 1", "Level 2", "Level 3", "Level 4"];

export const SUPPORT_LEVEL_LABEL: Record<SupportLevel, string> = {
  "Level 1": "Differentiated teaching (monitored)",
  "Level 2": "Supplementary adjustment",
  "Level 3": "Substantial adjustment",
  "Level 4": "Extensive individualised support",
};

export const SUPPORT_CATEGORIES: SupportCategory[] = [
  "Cognitive",
  "Social-Emotional",
  "Physical",
  "Sensory",
];

export const SUPPORT_CATEGORY_LABEL: Record<SupportCategory, string> = {
  Cognitive: "Learning and cognition",
  "Social-Emotional": "Social-emotional and behaviour",
  Physical: "Physical and mobility",
  Sensory: "Sensory (vision and hearing)",
};

export const LSEF_PILLARS: LsefPillar[] = [
  "Consultation",
  "Adjustment",
  "Monitoring",
  "Review",
];

export const LSEF_PILLAR_MEANING: Record<LsefPillar, string> = {
  Consultation:
    "Conversation with the guardian, caregiver or learner; a case conference with the SENCO or resource-unit teacher; a referral discussion with a clinic or specialist.",
  Adjustment:
    "The reasonable adjustment actually made in the lesson — the teaching action, not the intention.",
  Monitoring:
    "Observation of whether the adjustment worked, including notes written after a difficult episode.",
  Review:
    "Reviewing and revising the learner's support plan, support-level changes and end-of-term reviews.",
};

/** The sixteen languages recognised in section 6 of the Constitution of Zimbabwe. */
export const ZIM_LANGUAGES = [
  "English",
  "chiShona",
  "isiNdebele",
  "Chewa",
  "Chibarwe",
  "Kalanga",
  "Koisan",
  "Nambya",
  "Ndau",
  "Shangani",
  "Sotho",
  "Tonga",
  "Tswana",
  "Venda",
  "Xhosa",
  "Zimbabwean Sign Language",
] as const;

export const ZIM_PROVINCES = [
  "Bulawayo",
  "Harare",
  "Manicaland",
  "Mashonaland Central",
  "Mashonaland East",
  "Mashonaland West",
  "Masvingo",
  "Matabeleland North",
  "Matabeleland South",
  "Midlands",
] as const;

export const SCHOOL_TYPES = ["Government", "Council", "Mission", "Private"] as const;

export const SCHOOL_PHASES: SchoolPhase[] = ["ECD", "Junior", "Secondary"];

export const PHASE_LABEL: Record<SchoolPhase, string> = {
  ECD: "Early Childhood Development",
  Junior: "Infant and junior primary",
  Secondary: "Secondary",
};

export const LANGUAGE_PROFICIENCY = [
  "Emerging",
  "Developing",
  "Confident",
  "Fluent",
] as const;

export const CONTACT_CHANNELS = [
  "WhatsApp",
  "SMS",
  "Voice call",
  "In person",
  "Letter",
] as const;

export const GUARDIAN_RELATIONSHIPS = [
  "Mother",
  "Father",
  "Grandmother",
  "Grandfather",
  "Aunt",
  "Uncle",
  "Sibling caregiver",
  "Foster parent",
  "Other",
] as const;

export interface StudentProfile {
  /* support */
  supportCategory: SupportCategory;
  supportLevel: SupportLevel;
  primaryNeed: string | null;
  functionalDescription: string;
  assistiveAids: string | null;
  supportGoals: string | null;
  /* language and culture */
  homeLanguage: string;
  languageOfLearningProficiency: string;
  culturalBackground: string | null;
  totemClan: string | null;
  homeProvince: string | null;
  /* family and care */
  guardianRelationship: string | null;
  parentInDiaspora: boolean;
  diasporaContactChannel: string | null;
  preferredContactChannel: string | null;
  familyCommunicationPref: string | null;
  /* wellbeing — confidential */
  vulnerabilityFlags: string | null;
  traumaFlags: string | null;
  knownTriggers: string | null;
  calmingStrategies: string | null;
  strengths: string;
}

export interface Student {
  id: string;
  classId: string;
  firstName: string;
  lastName: string;
  preferredName: string;
  profile: StudentProfile;
}

export interface ClassRecord {
  id: string;
  name: string;
  phase: SchoolPhase;
  gradeOrForm: string;
  learningArea: string;
  mediumOfInstruction: string;
}

export interface CurriculumTopic {
  id: string;
  classId: string | null;
  learningArea: string;
  phase: SchoolPhase;
  gradeOrForm: string;
  topic: string;
  strand: string;
  description: string;
}

export interface AdjustmentRecord {
  id: string;
  studentId: string;
  classId: string;
  curriculumTopicId: string;
  activityDescription: string;
  generatedAdjustment: string;
  udlBenefit: string;
  culturalNote: string | null;
  traumaNote: string | null;
  rationale: string;
  pillar: LsefPillar;
  supportLevelAtTime: SupportLevel;
  teacherAction: string | null;
  status: AdjustmentStatus;
  createdAt: string;
  implementedAt: string | null;
}

export interface EvidenceLog {
  id: string;
  adjustmentId: string | null;
  studentId: string;
  logDate: string;
  term: number;
  weekNumber: number;
  pillar: LsefPillar;
  evidenceSummary: string;
  source: "AI-generated" | "teacher-edited" | "teacher-recorded";
  createdAt: string;
}

/* --------------------------------------------------------- demo workspace */
/* All learners below are synthetic. No real learner information is used.    */

export const demoClasses: ClassRecord[] = [
  {
    id: "class-ecd-b-sunshine",
    name: "ECD B Sunshine",
    phase: "ECD",
    gradeOrForm: "ECD B",
    learningArea: "Early Learning",
    mediumOfInstruction: "chiShona with emerging English",
  },
  {
    id: "class-grade-5-ruby",
    name: "Grade 5 Ruby",
    phase: "Junior",
    gradeOrForm: "Grade 5",
    learningArea: "Mathematics",
    mediumOfInstruction: "English",
  },
  {
    id: "class-form-2-blue",
    name: "Form 2 Blue",
    phase: "Secondary",
    gradeOrForm: "Form 2",
    learningArea: "Combined Science",
    mediumOfInstruction: "English",
  },
];

export const demoClass = demoClasses[2];

export const demoStudents: Student[] = [
  {
    id: "stu-tendai",
    classId: "class-ecd-b-sunshine",
    firstName: "Tendai",
    lastName: "Moyo",
    preferredName: "Tendai",
    profile: {
      supportCategory: "Cognitive",
      supportLevel: "Level 2",
      primaryNeed: "Delayed early language and attention in group activities",
      functionalDescription:
        "Follows one instruction at a time but loses the thread when two or three are given together. Settles quickly when an activity is sung or has a clear repeated pattern.",
      assistiveAids: "Picture cards for daily routine",
      supportGoals: "Follow a two-step instruction with a picture prompt by the end of term",
      homeLanguage: "chiShona",
      languageOfLearningProficiency: "Emerging",
      culturalBackground: "Shona family, Harare high-density suburb",
      totemClan: null,
      homeProvince: "Harare",
      guardianRelationship: "Mother",
      parentInDiaspora: false,
      diasporaContactChannel: null,
      preferredContactChannel: "WhatsApp",
      familyCommunicationPref: "Amai Moyo reads WhatsApp in chiShona and replies with voice notes",
      vulnerabilityFlags: null,
      traumaFlags: null,
      knownTriggers: "Being rushed between activities",
      calmingStrategies: "A familiar song, a helper job, sitting near the teacher",
      strengths: "An enthusiastic singer who leads the class rhymes and remembers every verse",
    },
  },
  {
    id: "stu-rutendo",
    classId: "class-ecd-b-sunshine",
    firstName: "Rutendo",
    lastName: "Chirisa",
    preferredName: "Rutendo",
    profile: {
      supportCategory: "Sensory",
      supportLevel: "Level 3",
      primaryNeed: "Reduced vision in the left eye; spectacles prescribed",
      functionalDescription:
        "Cannot see small print or anything held further than about two metres away. Works confidently with large, high-contrast materials placed directly in front of her.",
      assistiveAids: "Spectacles, enlarged picture cards, thick markers",
      supportGoals: "Wear spectacles for all table activities; use enlarged materials daily",
      homeLanguage: "chiShona",
      languageOfLearningProficiency: "Developing",
      culturalBackground: "Shona family, Mashonaland East",
      totemClan: null,
      homeProvince: "Mashonaland East",
      guardianRelationship: "Grandmother",
      parentInDiaspora: true,
      diasporaContactChannel: "WhatsApp",
      preferredContactChannel: "Voice call",
      familyCommunicationPref:
        "Gogo Chirisa prefers a voice call; Rutendo's mother works in South Africa and follows up on WhatsApp",
      vulnerabilityFlags: null,
      traumaFlags: null,
      knownTriggers: "Being asked to read from the board",
      calmingStrategies: "Move her materials close, allow extra time, pair with a buddy",
      strengths: "Careful and patient with tactile tasks; the best beadwork in the class",
    },
  },
  {
    id: "stu-nokuthula",
    classId: "class-grade-5-ruby",
    firstName: "Nokuthula",
    lastName: "Ncube",
    preferredName: "Nokuthula",
    profile: {
      supportCategory: "Sensory",
      supportLevel: "Level 3",
      primaryNeed: "Moderate hearing loss; uses hearing aids",
      functionalDescription:
        "Misses instructions given while the teacher is writing on the board or when the class is noisy. Understands well with a clear view of the speaker's face and written key words.",
      assistiveAids: "Hearing aids, written key-word list on the board",
      supportGoals: "Repeat back the lesson instruction accurately in four of five lessons",
      homeLanguage: "isiNdebele",
      languageOfLearningProficiency: "Confident",
      culturalBackground: "Ndebele family, Bulawayo",
      totemClan: null,
      homeProvince: "Bulawayo",
      guardianRelationship: "Mother",
      parentInDiaspora: false,
      diasporaContactChannel: null,
      preferredContactChannel: "WhatsApp",
      familyCommunicationPref: "Mrs Ncube prefers WhatsApp messages in isiNdebele or English",
      vulnerabilityFlags: null,
      traumaFlags: null,
      knownTriggers: "Group work in a noisy room; being spoken to from behind",
      calmingStrategies: "Front seating, face-to-face instructions, written back-up",
      strengths: "Quick and accurate with mental mathematics; a natural class monitor",
    },
  },
  {
    id: "stu-takudzwa",
    classId: "class-grade-5-ruby",
    firstName: "Takudzwa",
    lastName: "Mapfumo",
    preferredName: "Taku",
    profile: {
      supportCategory: "Cognitive",
      supportLevel: "Level 2",
      primaryNeed: "Difficulty holding multi-step instructions and sustaining attention",
      functionalDescription:
        "Starts strongly and then drifts during long written tasks. Re-engages quickly when the work is broken into short numbered steps or made practical.",
      assistiveAids: "Numbered step card on the desk",
      supportGoals: "Complete a four-step written task using the step card without reminders",
      homeLanguage: "chiShona",
      languageOfLearningProficiency: "Confident",
      culturalBackground: "Shona family, Chitungwiza",
      totemClan: null,
      homeProvince: "Harare",
      guardianRelationship: "Father",
      parentInDiaspora: false,
      diasporaContactChannel: null,
      preferredContactChannel: "SMS",
      familyCommunicationPref: "Baba Mapfumo has a basic phone and prefers short SMS messages",
      vulnerabilityFlags: null,
      traumaFlags: null,
      knownTriggers: "Long spoken instructions, unstructured time",
      calmingStrategies: "A movement job, short written steps, a check-in halfway",
      strengths: "Excellent at practical measuring tasks and explaining his method aloud",
    },
  },
  {
    id: "stu-sibusiso",
    classId: "class-grade-5-ruby",
    firstName: "Sibusiso",
    lastName: "Ndlovu",
    preferredName: "Sibu",
    profile: {
      supportCategory: "Social-Emotional",
      supportLevel: "Level 2",
      primaryNeed: "Anxiety about being wrong in front of the class",
      functionalDescription:
        "Knows the work but will not volunteer an answer and goes quiet if corrected publicly. Contributes freely in a pair or when he can write the answer first.",
      assistiveAids: null,
      supportGoals: "Offer one answer to the whole class each week with advance warning",
      homeLanguage: "isiNdebele",
      languageOfLearningProficiency: "Confident",
      culturalBackground: "Ndebele family, Matabeleland South",
      totemClan: null,
      homeProvince: "Matabeleland South",
      guardianRelationship: "Aunt",
      parentInDiaspora: false,
      diasporaContactChannel: null,
      preferredContactChannel: "WhatsApp",
      familyCommunicationPref: "His aunt prefers WhatsApp in the evening after work",
      vulnerabilityFlags: null,
      traumaFlags: null,
      knownTriggers: "Being called on without warning; public correction",
      calmingStrategies: "Advance warning of a question, pair work, quiet praise",
      strengths: "Thoughtful written reasoning and generous help to classmates in pairs",
    },
  },
  {
    id: "stu-anesu",
    classId: "class-form-2-blue",
    firstName: "Anesu",
    lastName: "Kanyemba",
    preferredName: "Anesu",
    profile: {
      supportCategory: "Physical",
      supportLevel: "Level 4",
      primaryNeed: "Wheelchair user; limited hand strength for long writing",
      functionalDescription:
        "Needs a clear path to a bench at a workable height and cannot stand for practical work. Sustained handwriting becomes painful, so long written answers do not show her real understanding.",
      assistiveAids: "Wheelchair, adjustable-height bench space, pencil grip, scribe for long tasks",
      supportGoals:
        "Take part in every practical from a seated station; use a scribe or short-answer format for long writing",
      homeLanguage: "chiShona",
      languageOfLearningProficiency: "Fluent",
      culturalBackground: "Shona family, Harare",
      totemClan: "Shumba",
      homeProvince: "Harare",
      guardianRelationship: "Mother",
      parentInDiaspora: false,
      diasporaContactChannel: null,
      preferredContactChannel: "WhatsApp",
      familyCommunicationPref: "Mai Kanyemba prefers WhatsApp and can visit the school on request",
      vulnerabilityFlags: null,
      traumaFlags: null,
      knownTriggers: "Being left out of a practical because of the bench layout",
      calmingStrategies: "Plan her station before the lesson; give her a defined role",
      strengths: "Draws precise, correctly labelled science diagrams the class learns from",
    },
  },
  {
    id: "stu-maano",
    classId: "class-form-2-blue",
    firstName: "Maano",
    lastName: "Mweemba",
    preferredName: "Maano",
    profile: {
      supportCategory: "Cognitive",
      supportLevel: "Level 3",
      primaryNeed: "Learning through English as an additional language",
      functionalDescription:
        "Understands the science but the English language load hides it. Loses meaning in long written questions, and answers far more fully when he can speak first or use a diagram.",
      assistiveAids: "Bilingual key-word list, diagram answer templates",
      supportGoals: "Use the key-word list to write one full paragraph answer each week",
      homeLanguage: "Tonga",
      languageOfLearningProficiency: "Emerging",
      culturalBackground: "Tonga family from Binga district, Matabeleland North",
      totemClan: null,
      homeProvince: "Matabeleland North",
      guardianRelationship: "Uncle",
      parentInDiaspora: false,
      diasporaContactChannel: null,
      preferredContactChannel: "Voice call",
      familyCommunicationPref:
        "His uncle prefers a voice call; a Tonga-speaking colleague can help with wording",
      vulnerabilityFlags: null,
      traumaFlags: null,
      knownTriggers: "Long English reading passages under time pressure",
      calmingStrategies: "Let him explain aloud first; give the key words before the lesson",
      strengths: "A strong oral storyteller who explains processes vividly in his own words",
    },
  },
  {
    id: "stu-kudakwashe",
    classId: "class-form-2-blue",
    firstName: "Kudakwashe",
    lastName: "Bere",
    preferredName: "Kuda",
    profile: {
      supportCategory: "Social-Emotional",
      supportLevel: "Level 3",
      primaryNeed: "Grief and disrupted concentration following a family bereavement",
      functionalDescription:
        "Concentration comes and goes, and unexpected changes to the lesson can tip her into withdrawal. Advance notice and a genuine choice keep her in the room and working.",
      assistiveAids: null,
      supportGoals: "Stay in the lesson with a quiet signal instead of leaving the room",
      homeLanguage: "chiShona",
      languageOfLearningProficiency: "Fluent",
      culturalBackground: "Shona family, Masvingo",
      totemClan: "Soko",
      homeProvince: "Masvingo",
      guardianRelationship: "Grandmother",
      parentInDiaspora: false,
      diasporaContactChannel: null,
      preferredContactChannel: "Voice call",
      familyCommunicationPref: "Gogo Bere has no smartphone and prefers a voice call in chiShona",
      vulnerabilityFlags:
        "Recent bereavement in the family; living with her grandmother — strictly confidential",
      traumaFlags: "Grief; sensitive to family-themed tasks and sudden change",
      knownTriggers: "Family-themed writing tasks, unexpected timetable changes, raised voices",
      calmingStrategies: "Advance notice, a quiet signal to step out, a task with a clear end",
      strengths: "Careful, methodical practical work and quiet leadership in small groups",
    },
  },
  {
    id: "stu-thandiwe",
    classId: "class-form-2-blue",
    firstName: "Thandiwe",
    lastName: "Dube",
    preferredName: "Thandi",
    profile: {
      supportCategory: "Cognitive",
      supportLevel: "Level 2",
      primaryNeed: "Specific reading difficulty; slow, effortful decoding",
      functionalDescription:
        "Decoding unfamiliar text is slow and tiring, which hides strong reasoning. Comprehension is on par with the class when a text is previewed or read aloud.",
      assistiveAids: "Texts sent ahead, larger line spacing, oral answer option",
      supportGoals: "Preview each new text a day ahead; answer orally for long-response questions",
      homeLanguage: "isiNdebele",
      languageOfLearningProficiency: "Confident",
      culturalBackground: "Ndebele family, Bulawayo",
      totemClan: null,
      homeProvince: "Bulawayo",
      guardianRelationship: "Mother",
      parentInDiaspora: true,
      diasporaContactChannel: "WhatsApp",
      preferredContactChannel: "WhatsApp",
      familyCommunicationPref:
        "Her mother works in the United Kingdom and checks WhatsApp in the evening; an aunt is the day-to-day contact",
      vulnerabilityFlags: null,
      traumaFlags: null,
      knownTriggers: "Reading aloud unprepared; timed reading tests",
      calmingStrategies: "Advance copies of the text, partner reading, oral response option",
      strengths: "An outstanding oral contributor who reasons scientifically out loud",
    },
  },
];

const ecdTopics: Array<Omit<CurriculumTopic, "id" | "classId">> = [
  ["Colours around us", "Visual Arts and Perception", "Naming and sorting colours using everyday objects from home and the school yard."],
  ["Shapes we can see", "Mathematics and Science", "Recognising circles, squares and triangles in classroom objects, huts, pots and signs."],
  ["Counting to twenty", "Mathematics and Science", "Counting stones, bottle tops and claps to twenty with one-to-one matching."],
  ["Rhymes and songs", "Language, Literacy and Communication", "Learning chiShona and English rhymes with actions to build listening and rhythm."],
  ["My family and home", "Social Studies", "Talking about the people we live with and the jobs we do at home, respectfully and without prying."],
  ["Animals we know", "Mathematics and Science", "Naming farm and wild animals, their sounds and where they live."],
  ["Keeping clean and healthy", "Physical Education, Sport and Mass Displays", "Handwashing, tooth brushing and safe drinking water routines."],
  ["Big and small, long and short", "Mathematics and Science", "Comparing size and length using sticks, containers and hands."],
].map(([topic, strand, description]) => ({
  learningArea: "Early Learning",
  phase: "ECD" as SchoolPhase,
  gradeOrForm: "ECD B",
  topic,
  strand,
  description,
}));

const gradeFiveTopics: Array<Omit<CurriculumTopic, "id" | "classId">> = [
  ["Whole numbers to 100 000", "Number", "Reading, writing, ordering and rounding whole numbers in real contexts."],
  ["Addition and subtraction", "Number Operations", "Written and mental strategies for adding and subtracting large numbers."],
  ["Common fractions", "Number", "Naming, comparing and adding simple fractions using shared objects."],
  ["Measures: length and mass", "Measures", "Measuring in metres, centimetres, kilograms and grams with classroom equipment."],
  ["Money and budgeting", "Measures", "Working with Zimbabwean currency: making change, comparing prices and simple budgets."],
  ["Geometry: shapes and angles", "Geometry", "Identifying and drawing 2D shapes, right angles and lines of symmetry."],
  ["Data handling", "Statistics", "Collecting class data and showing it in tally charts, tables and bar graphs."],
  ["Time and the calendar", "Measures", "Telling time, reading timetables and calculating durations across the school day."],
].map(([topic, strand, description]) => ({
  learningArea: "Mathematics",
  phase: "Junior" as SchoolPhase,
  gradeOrForm: "Grade 5",
  topic,
  strand,
  description,
}));

/*
 * Form 2 topics taken from the published MoPSE secondary syllabi (2015–2022
 * edition, Forms 1–4). Topic numbers and learning objectives follow the
 * syllabus competency matrices. Teachers must confirm wording against the
 * school's copy before relying on it for formal assessment.
 */
const CS = "MoPSE Combined Science Syllabus Forms 1–4 (2015–2022)";
const ART = "MoPSE Art Syllabus Forms 1–4 (2015–2022)";
const AGR = "MoPSE Agriculture Syllabus Forms 1–4 (2015–2022)";

const formTwoTopics: Array<Omit<CurriculumTopic, "id" | "classId">> = (
  [
    ["Combined Science", "8.4.1 Types of Variation", "Biology", "Learners should be able to: state differences among living organisms (height, mass, shoe size, seed size in a pod, skin/coat colour, sex, handedness, tongue rolling); compare continuous and discontinuous variation; draw bar graphs to show variations in living organisms.", CS],
    ["Combined Science", "8.4.2 Nutrition", "Biology", "Learners should be able to: explain the importance of plants as producers and animals as consumers; state the word equation for photosynthesis; outline the route followed by food in the human alimentary canal.", CS],
    ["Combined Science", "8.4.3 Respiratory Organs", "Biology", "Learners should be able to: state the word equation for respiration (glucose + oxygen → carbon dioxide + water); state that energy is released during respiration; label parts of the respiratory system.", CS],
    ["Combined Science", "8.4.4 Transport Systems", "Biology", "Learners should be able to: outline the internal structures of a root and stem of a dicotyledonous plant; describe water and ion uptake; draw and label the structure of the heart; state the functions of the heart.", CS],
    ["Combined Science", "8.4.6 Health and Diseases", "Biology", "Learners should be able to: state causes of diseases (contaminated food, water, air); describe causes of bilharzia; describe the life cycle of the bilharzia parasite.", CS],
    ["Combined Science", "8.5.1 Separation", "Chemistry", "Learners should be able to: state applications of separation and production processes such as sugar production.", CS],
    ["Combined Science", "8.6.6 Magnetism and Electricity", "Physics", "Learners should be able to: state the law of magnetism; define current and voltage; state the SI units of current and voltage; calculate electrical power (power = current × voltage).", CS],
    ["Art", "8.2.1 History of Rock Art in Zimbabwe", "History of Art and Cultural Dimensions", "Learners should be able to: name places in Zimbabwe where rock paintings are found; outline the themes depicted on rock paintings. Content: Rock Art of Zimbabwe; Heritage Sites.", ART],
    ["Art", "8.2.2 Elements of Art and Principles of Design", "The Creative Process and Art Making", "Learners should be able to: identify elements of art in an artwork (line, colour, texture, shape, form, tone, value); critique how principles of design were used in an artwork.", ART],
    ["Art", "8.2.2 Development of Themes in Art", "The Creative Process and Art Making", "Learners should be able to: identify a variety of themes in art; select a theme to work on; examine themes listed; design sketches of chosen themes.", ART],
    ["Art", "8.2.3 Zimbabwe Stone Sculpture", "Art Appreciation and Aesthetic Awareness", "Learners should be able to: explain the origins and historical background of contemporary Zimbabwean stone sculpture. Content: Zimbabwean birds; religion, legend and folklore; types of stones for sculpture; post-independence sculpture.", ART],
    ["Art", "8.2.4 Graphic Design", "Art and Technology", "Learners should be able to: demonstrate the steps followed in the design process; identify a design problem; develop an art technology portfolio.", ART],
    ["Agriculture", "5.2 Soil and Water", "Soil and Water", "Syllabus objectives 4.3 and 4.13: relate the environment and climatic conditions to agricultural activities; practise conservation techniques to protect the environment. Sub-topics include soil texture, structure, fertility, erosion and conservation.", AGR],
    ["Agriculture", "5.3 Crop Husbandry", "Crop Husbandry", "Syllabus objectives 4.2 and 4.12: select suitable techniques, equipment and materials for safe and correct use; apply scientific principles and indigenous knowledge systems to improve nutritional value and food security.", AGR],
    ["Agriculture", "5.4 Animal Husbandry", "Animal Husbandry", "Syllabus objectives 4.1 and 4.2: relate the socio-economic importance of agriculture to the country; select suitable techniques, equipment and materials for safe and correct use.", AGR],
  ] as const
).map(([learningArea, topic, strand, objectives, source]) => ({
  learningArea,
  phase: "Secondary" as SchoolPhase,
  gradeOrForm: "Form 2",
  topic,
  strand,
  description: `${objectives} Source: ${source}.`,
}));

export const demoTopicsByClass: Record<string, Array<Omit<CurriculumTopic, "id" | "classId">>> = {
  "class-ecd-b-sunshine": ecdTopics,
  "class-grade-5-ruby": gradeFiveTopics,
  "class-form-2-blue": formTwoTopics,
};

export const demoTopics: CurriculumTopic[] = Object.entries(demoTopicsByClass).flatMap(
  ([classId, topics]) =>
    topics.map((t, i) => ({ ...t, id: `${classId}-topic-${i}`, classId })),
);

/* ---------------------------------------------------------------- helpers */

export function studentInitials(student: Student): string {
  return `${student.firstName[0]}${student.lastName[0]}`.toUpperCase();
}

/** True when the learner's home language is not the medium of instruction. */
export function isMultilingual(student: Student): boolean {
  return !!student.profile.homeLanguage && student.profile.homeLanguage !== "English";
}

export function hasTrauma(student: Student): boolean {
  return !!student.profile.traumaFlags;
}
