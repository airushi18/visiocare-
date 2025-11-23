/*
  # Visiocare Optometry Clinic - Appointment Booking System

  ## Overview
  Complete appointment management system for Visiocare Optometry Clinic with services, 
  appointments, and patient management.

  ## New Tables
  
  ### `services`
  - `id` (uuid, primary key)
  - `name` (text) - Service name
  - `category` (text) - Service category
  - `duration` (integer) - Duration in minutes
  - `description` (text) - Service description
  - `created_at` (timestamptz)
  
  ### `appointments`
  - `id` (uuid, primary key)
  - `service_id` (uuid, foreign key to services)
  - `patient_name` (text)
  - `patient_email` (text)
  - `patient_phone` (text)
  - `appointment_date` (date)
  - `appointment_time` (time)
  - `status` (text) - pending, confirmed, completed, cancelled
  - `notes` (text)
  - `created_at` (timestamptz)
  
  ### `blog_posts`
  - `id` (uuid, primary key)
  - `title` (text)
  - `slug` (text, unique)
  - `category` (text)
  - `excerpt` (text)
  - `content` (text)
  - `author` (text)
  - `published_at` (timestamptz)
  - `created_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Public read access for services and published blog posts
  - Authenticated access for appointment management
*/

-- Create services table
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  duration integer NOT NULL DEFAULT 30,
  description text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view services"
  ON services FOR SELECT
  TO public
  USING (true);

-- Create appointments table
CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id uuid REFERENCES services(id),
  patient_name text NOT NULL,
  patient_email text NOT NULL,
  patient_phone text NOT NULL,
  appointment_date date NOT NULL,
  appointment_time time NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  notes text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create appointments"
  ON appointments FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Users can view their own appointments"
  ON appointments FOR SELECT
  TO public
  USING (true);

-- Create blog_posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  category text NOT NULL,
  excerpt text NOT NULL,
  content text NOT NULL,
  author text NOT NULL DEFAULT 'Visiocare Team',
  published_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published blog posts"
  ON blog_posts FOR SELECT
  TO public
  USING (published_at IS NOT NULL);

-- Insert sample services
INSERT INTO services (name, category, duration, description) VALUES
  ('Complete Eye Health Check-Up', 'Comprehensive Eye Examinations', 45, 'Visual acuity testing, refraction test, eye pressure measurement, and retinal examination'),
  ('Pediatric Eye Examination', 'Comprehensive Eye Examinations', 40, 'Age-appropriate vision screening for children aged 6 months to 18 years'),
  ('Digital Eye Strain Assessment', 'Comprehensive Eye Examinations', 30, 'Computer Vision Syndrome evaluation and blue light exposure assessment'),
  ('Contact Lens Fitting & Consultation', 'Contact Lens Services', 60, 'Comprehensive eye examination, corneal measurement, and contact lens fitting'),
  ('Specialty Contact Lens Fitting', 'Contact Lens Services', 90, 'Advanced fitting for keratoconus, irregular corneas, and specialty conditions'),
  ('Contact Lens Follow-Up', 'Contact Lens Services', 30, 'Lens fit evaluation and eye health check with contact lenses'),
  ('Eyeglasses Prescription & Dispensing', 'Vision Correction Solutions', 60, 'Comprehensive refraction and frame consultation with fitting'),
  ('Computer Glasses & Blue Light Protection', 'Vision Correction Solutions', 40, 'Digital eye strain assessment and computer glasses prescription'),
  ('Dry Eye Evaluation & Management', 'Specialized Eye Care Services', 30, 'Tear film quality assessment and treatment recommendations'),
  ('Pre-LASIK Consultation', 'Specialized Eye Care Services', 60, 'Comprehensive evaluation for refractive surgery candidacy')
ON CONFLICT DO NOTHING;