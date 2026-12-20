-- ============================================================================
-- WCCT Alumni Association — Supabase PostgreSQL Schema, Indexes & RLS Policies
-- ============================================================================
-- Run this script in the Supabase SQL Editor to initialize your database.

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- 1. ENUMS
-- ============================================================================
DO $$ BEGIN
  CREATE TYPE admin_role AS ENUM ('super_admin', 'editor', 'data_manager');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE alumni_status AS ENUM ('pending', 'approved', 'hidden', 'draft', 'rejected');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE request_status AS ENUM ('new', 'in_progress', 'resolved', 'archived');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- ============================================================================
-- 2. TABLES
-- ============================================================================

-- Admin Roles (maps Supabase Auth users to RBAC roles)
CREATE TABLE IF NOT EXISTS public.admin_roles (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  role admin_role NOT NULL DEFAULT 'editor',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Alumni Directory & Registrations
CREATE TABLE IF NOT EXISTS public.alumni (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  batch_year TEXT NOT NULL,
  class_section TEXT,
  roll_no TEXT,
  profession TEXT NOT NULL,
  organisation TEXT,
  designation TEXT,
  city TEXT,
  country TEXT DEFAULT 'Pakistan',
  phone TEXT,
  email TEXT,
  photo_url TEXT,
  bio TEXT,
  willing_to_mentor BOOLEAN NOT NULL DEFAULT FALSE,
  mentor_field TEXT,
  consent_show_profile BOOLEAN NOT NULL DEFAULT TRUE,
  consent_show_phone BOOLEAN NOT NULL DEFAULT FALSE,
  consent_show_email BOOLEAN NOT NULL DEFAULT FALSE,
  status alumni_status NOT NULL DEFAULT 'pending',
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Committee Members / Representatives
CREATE TABLE IF NOT EXISTS public.committee_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  role_title TEXT NOT NULL,
  batch_year TEXT NOT NULL,
  bio TEXT,
  photo_url TEXT,
  display_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Events
CREATE TABLE IF NOT EXISTS public.events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  event_date TIMESTAMPTZ NOT NULL,
  end_date TIMESTAMPTZ,
  location TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Reunion',
  summary TEXT NOT NULL,
  description TEXT,
  banner_url TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Event RSVPs
CREATE TABLE IF NOT EXISTS public.event_rsvps (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  batch_year TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  guests_count INT NOT NULL DEFAULT 1,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Announcements / Notices
CREATE TABLE IF NOT EXISTS public.announcements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'General',
  content TEXT NOT NULL,
  is_pinned BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Achievements / Success Stories
CREATE TABLE IF NOT EXISTS public.achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  alumni_name TEXT NOT NULL,
  batch_year TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Leadership',
  summary TEXT NOT NULL,
  story TEXT NOT NULL,
  image_url TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Gallery Photos
CREATE TABLE IF NOT EXISTS public.gallery_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  album TEXT NOT NULL DEFAULT 'Campus',
  caption TEXT,
  image_url TEXT NOT NULL,
  batch_year TEXT,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Give Back (Fee Support / Donation Inquiries)
CREATE TABLE IF NOT EXISTS public.give_back_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  request_type TEXT NOT NULL CHECK (request_type IN ('fee_support', 'donation_offer', 'general')),
  full_name TEXT NOT NULL,
  batch_year TEXT,
  email TEXT NOT NULL,
  phone TEXT,
  amount_or_support TEXT,
  message TEXT NOT NULL,
  status request_status NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Mentoring / Career Help Requests
CREATE TABLE IF NOT EXISTS public.mentoring_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  mentee_name TEXT NOT NULL,
  batch_year TEXT,
  email TEXT NOT NULL,
  phone TEXT,
  field TEXT NOT NULL,
  preferred_mentor_id UUID REFERENCES public.alumni(id) ON DELETE SET NULL,
  message TEXT NOT NULL,
  status request_status NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Contact Messages (also used for "Contact via Admin" directory inquiries)
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  batch_year TEXT,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status request_status NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 3. INDEXES
-- ============================================================================
CREATE INDEX IF NOT EXISTS idx_alumni_status ON public.alumni(status);
CREATE INDEX IF NOT EXISTS idx_alumni_batch ON public.alumni(batch_year);
CREATE INDEX IF NOT EXISTS idx_alumni_profession ON public.alumni(profession);
CREATE INDEX IF NOT EXISTS idx_alumni_country ON public.alumni(country);
CREATE INDEX IF NOT EXISTS idx_alumni_city ON public.alumni(city);
CREATE INDEX IF NOT EXISTS idx_alumni_mentor ON public.alumni(willing_to_mentor) WHERE willing_to_mentor = TRUE;
CREATE INDEX IF NOT EXISTS idx_alumni_name_trgm ON public.alumni(full_name);

CREATE INDEX IF NOT EXISTS idx_events_date ON public.events(event_date);
CREATE INDEX IF NOT EXISTS idx_rsvps_event_id ON public.event_rsvps(event_id);
CREATE INDEX IF NOT EXISTS idx_announcements_published ON public.announcements(is_published, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_achievements_published ON public.achievements(is_published, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_gallery_album ON public.gallery_items(album);

-- ============================================================================
-- 4. PUBLIC PRIVACY-SAFE VIEW FOR DIRECTORY
-- ============================================================================
-- Ensures phone & email are masked at the database layer unless consented.
CREATE OR REPLACE VIEW public.public_alumni_directory AS
SELECT
  id,
  full_name,
  batch_year,
  class_section,
  profession,
  organisation,
  designation,
  city,
  country,
  CASE WHEN consent_show_phone THEN phone ELSE NULL END AS phone,
  CASE WHEN consent_show_email THEN email ELSE NULL END AS email,
  photo_url,
  bio,
  willing_to_mentor,
  mentor_field,
  consent_show_profile,
  consent_show_phone,
  consent_show_email,
  is_featured,
  is_verified,
  created_at
FROM public.alumni
WHERE status = 'approved' AND consent_show_profile = TRUE;

-- ============================================================================
-- 5. UPDATED_AT TRIGGER
-- ============================================================================
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_alumni_updated_at ON public.alumni;
CREATE TRIGGER trg_alumni_updated_at
  BEFORE UPDATE ON public.alumni
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- 6. ROW LEVEL SECURITY (RLS) HELPERS & POLICIES
-- ============================================================================
CREATE OR REPLACE FUNCTION public.get_my_admin_role()
RETURNS admin_role
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.admin_roles WHERE user_id = auth.uid() LIMIT 1;
$$;

-- Enable RLS on all tables
ALTER TABLE public.admin_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alumni ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.committee_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_rsvps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.give_back_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mentoring_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- ADMIN ROLES policies
CREATE POLICY "Admins can view their own role"
  ON public.admin_roles FOR SELECT
  USING (auth.uid() = user_id OR public.get_my_admin_role() = 'super_admin');

CREATE POLICY "Super admins manage roles"
  ON public.admin_roles FOR ALL
  USING (public.get_my_admin_role() = 'super_admin')
  WITH CHECK (public.get_my_admin_role() = 'super_admin');

-- ALUMNI policies
CREATE POLICY "Public can view approved consented alumni"
  ON public.alumni FOR SELECT
  USING (status = 'approved' AND consent_show_profile = TRUE);

CREATE POLICY "Admins and data managers can view all alumni"
  ON public.alumni FOR SELECT
  USING (public.get_my_admin_role() IN ('super_admin', 'data_manager', 'editor'));

CREATE POLICY "Public can submit pending registration"
  ON public.alumni FOR INSERT
  WITH CHECK (status = 'pending');

CREATE POLICY "Super admins and data managers can manage alumni"
  ON public.alumni FOR ALL
  USING (public.get_my_admin_role() IN ('super_admin', 'data_manager'))
  WITH CHECK (public.get_my_admin_role() IN ('super_admin', 'data_manager'));

-- COMMITTEE MEMBERS policies
CREATE POLICY "Public can view active committee"
  ON public.committee_members FOR SELECT
  USING (is_active = TRUE);

CREATE POLICY "Super admins and editors manage committee"
  ON public.committee_members FOR ALL
  USING (public.get_my_admin_role() IN ('super_admin', 'editor'))
  WITH CHECK (public.get_my_admin_role() IN ('super_admin', 'editor'));

-- EVENTS policies
CREATE POLICY "Public can view published events"
  ON public.events FOR SELECT
  USING (is_published = TRUE OR public.get_my_admin_role() IN ('super_admin', 'editor'));

CREATE POLICY "Super admins and editors manage events"
  ON public.events FOR ALL
  USING (public.get_my_admin_role() IN ('super_admin', 'editor'))
  WITH CHECK (public.get_my_admin_role() IN ('super_admin', 'editor'));

-- EVENT RSVPS policies
CREATE POLICY "Public can submit event RSVP"
  ON public.event_rsvps FOR INSERT
  WITH CHECK (TRUE);

CREATE POLICY "Admins can view and manage RSVPs"
  ON public.event_rsvps FOR ALL
  USING (public.get_my_admin_role() IN ('super_admin', 'editor', 'data_manager'))
  WITH CHECK (public.get_my_admin_role() IN ('super_admin', 'editor', 'data_manager'));

-- ANNOUNCEMENTS policies
CREATE POLICY "Public can view published announcements"
  ON public.announcements FOR SELECT
  USING (is_published = TRUE OR public.get_my_admin_role() IN ('super_admin', 'editor'));

CREATE POLICY "Super admins and editors manage announcements"
  ON public.announcements FOR ALL
  USING (public.get_my_admin_role() IN ('super_admin', 'editor'))
  WITH CHECK (public.get_my_admin_role() IN ('super_admin', 'editor'));

-- ACHIEVEMENTS policies
CREATE POLICY "Public can view published achievements"
  ON public.achievements FOR SELECT
  USING (is_published = TRUE OR public.get_my_admin_role() IN ('super_admin', 'editor'));

CREATE POLICY "Super admins and editors manage achievements"
  ON public.achievements FOR ALL
  USING (public.get_my_admin_role() IN ('super_admin', 'editor'))
  WITH CHECK (public.get_my_admin_role() IN ('super_admin', 'editor'));

-- GALLERY policies
CREATE POLICY "Public can view published gallery items"
  ON public.gallery_items FOR SELECT
  USING (is_published = TRUE OR public.get_my_admin_role() IN ('super_admin', 'editor'));

CREATE POLICY "Super admins and editors manage gallery"
  ON public.gallery_items FOR ALL
  USING (public.get_my_admin_role() IN ('super_admin', 'editor'))
  WITH CHECK (public.get_my_admin_role() IN ('super_admin', 'editor'));

-- GIVE BACK, MENTORING & CONTACT REQUESTS policies
CREATE POLICY "Public can submit give back requests"
  ON public.give_back_requests FOR INSERT
  WITH CHECK (TRUE);

CREATE POLICY "Admins manage give back requests"
  ON public.give_back_requests FOR ALL
  USING (public.get_my_admin_role() IN ('super_admin', 'editor', 'data_manager'))
  WITH CHECK (public.get_my_admin_role() IN ('super_admin', 'editor', 'data_manager'));

CREATE POLICY "Public can submit mentoring requests"
  ON public.mentoring_requests FOR INSERT
  WITH CHECK (TRUE);

CREATE POLICY "Admins manage mentoring requests"
  ON public.mentoring_requests FOR ALL
  USING (public.get_my_admin_role() IN ('super_admin', 'editor', 'data_manager'))
  WITH CHECK (public.get_my_admin_role() IN ('super_admin', 'editor', 'data_manager'));

CREATE POLICY "Public can submit contact messages"
  ON public.contact_messages FOR INSERT
  WITH CHECK (TRUE);

CREATE POLICY "Admins manage contact messages"
  ON public.contact_messages FOR ALL
  USING (public.get_my_admin_role() IN ('super_admin', 'editor', 'data_manager'))
  WITH CHECK (public.get_my_admin_role() IN ('super_admin', 'editor', 'data_manager'));

-- ============================================================================
-- 7. STORAGE BUCKETS (Profile Photos & Gallery)
-- ============================================================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('alumni-photos', 'alumni-photos', TRUE)
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public)
VALUES ('gallery', 'gallery', TRUE)
ON CONFLICT (id) DO NOTHING;

-- Public read access to both buckets
CREATE POLICY "Public read alumni-photos"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'alumni-photos');

CREATE POLICY "Public upload alumni-photos"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'alumni-photos');

CREATE POLICY "Public read gallery"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'gallery');

CREATE POLICY "Admins upload gallery"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'gallery' AND public.get_my_admin_role() IN ('super_admin', 'editor'));
