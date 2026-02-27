-- Add profile completion fields for step 2 of signup

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS age INTEGER CHECK (age >= 1 AND age <= 150),
  ADD COLUMN IF NOT EXISTS gender TEXT,
  ADD COLUMN IF NOT EXISTS profile_completed_at TIMESTAMPTZ;
