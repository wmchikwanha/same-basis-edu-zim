-- profiles
ALTER TABLE public.profiles RENAME COLUMN state TO province;
ALTER TABLE public.profiles ALTER COLUMN province SET DEFAULT 'Harare';
UPDATE public.profiles SET province = 'Harare' WHERE province IS NULL OR province NOT IN ('Bulawayo','Harare','Manicaland','Mashonaland Central','Mashonaland East','Mashonaland West','Masvingo','Matabeleland North','Matabeleland South','Midlands');
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS school_type text NOT NULL DEFAULT 'Government';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS phase text NOT NULL DEFAULT 'Secondary';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS term_config jsonb NOT NULL DEFAULT '{"term1":{"start":"2026-01-13","end":"2026-04-09"},"term2":{"start":"2026-05-05","end":"2026-08-06"},"term3":{"start":"2026-09-08","end":"2026-12-03"}}'::jsonb;
UPDATE public.profiles SET school_name = 'Chikomo Secondary School' WHERE school_name IS NULL OR school_name = '' OR school_name ILIKE '%Main Stream High School%';

-- classes
ALTER TABLE public.classes RENAME COLUMN subject TO learning_area;
ALTER TABLE public.classes ADD COLUMN IF NOT EXISTS phase text NOT NULL DEFAULT 'Secondary';
ALTER TABLE public.classes ADD COLUMN IF NOT EXISTS grade_or_form text NOT NULL DEFAULT 'Form 2';
ALTER TABLE public.classes ADD COLUMN IF NOT EXISTS medium_of_instruction text NOT NULL DEFAULT 'English';

-- curriculum topics
ALTER TABLE public.curriculum_topics RENAME COLUMN subject TO learning_area;
ALTER TABLE public.curriculum_topics ADD COLUMN IF NOT EXISTS phase text NOT NULL DEFAULT 'Secondary';
ALTER TABLE public.curriculum_topics ADD COLUMN IF NOT EXISTS grade_or_form text NOT NULL DEFAULT 'Form 2';
ALTER TABLE public.curriculum_topics ADD COLUMN IF NOT EXISTS class_id uuid REFERENCES public.classes(id) ON DELETE CASCADE;

-- adjustments
ALTER TABLE public.adjustments RENAME COLUMN nccd_pillar TO pillar;
ALTER TABLE public.adjustments RENAME COLUMN evidence_type TO support_level_at_time;
ALTER TABLE public.adjustments ALTER COLUMN support_level_at_time SET DEFAULT 'Level 1';
UPDATE public.adjustments SET support_level_at_time = CASE support_level_at_time
  WHEN 'QDTP' THEN 'Level 1'
  WHEN 'Supplementary' THEN 'Level 2'
  WHEN 'Substantial' THEN 'Level 3'
  WHEN 'Extensive' THEN 'Level 4'
  ELSE support_level_at_time END;

-- evidence logs
ALTER TABLE public.evidence_logs ADD COLUMN IF NOT EXISTS term integer NOT NULL DEFAULT 1;