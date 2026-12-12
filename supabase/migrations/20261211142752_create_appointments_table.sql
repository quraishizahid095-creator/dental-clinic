/*
# Create appointments table for dental clinic booking

1. New Tables
- `appointments`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - patient's full name
  - `email` (text, not null) - patient's contact email
  - `phone` (text, not null) - patient's phone number
  - `service` (text, not null) - requested treatment/service
  - `dentist` (text, not null) - preferred dentist, or "no-preference"
  - `date` (date, not null) - preferred appointment date
  - `time` (text, not null) - preferred appointment time slot
  - `notes` (text, nullable) - extra message from the patient
  - `status` (text, not null, default 'pending') - booking status
  - `created_at` (timestamptz, default now)

2. Security
- Enable RLS on `appointments`.
- Grant INSERT to `anon` + `authenticated` so visitors can book without an account.
- Grant SELECT on nothing to anon: appointment data is private to the clinic;
  there is no sign-in in this app, so no read path is exposed.
- Insert-only policy: anyone can create a booking; nobody can read or modify
  bookings through the public API.
*/

CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  service text NOT NULL,
  dentist text NOT NULL DEFAULT 'no-preference',
  date date NOT NULL,
  time text NOT NULL,
  notes text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, phone, service, dentist, date, time, notes)
  ON appointments TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can book an appointment" ON appointments;
CREATE POLICY "Anyone can book an appointment"
ON appointments FOR INSERT
TO anon, authenticated
WITH CHECK (true);
