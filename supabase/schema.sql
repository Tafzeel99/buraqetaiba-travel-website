-- Schema for Buraq e Taiba Travel Website (Supabase)

-- 1. Create Packages Table
CREATE TABLE IF NOT EXISTS public.packages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  badge TEXT,
  badge_gold BOOLEAN DEFAULT false,
  location TEXT NOT NULL,
  price TEXT NOT NULL,
  price_sharing TEXT,
  price_quad TEXT,
  price_triple TEXT,
  price_double TEXT,
  days TEXT NOT NULL,
  flight TEXT NOT NULL,
  flight_departure TEXT,
  hotel_makkah TEXT NOT NULL,
  hotel_makkah_dist TEXT NOT NULL,
  hotel_makkah_drive_link TEXT,
  hotel_madinah TEXT NOT NULL,
  hotel_madinah_dist TEXT NOT NULL,
  hotel_madinah_drive_link TEXT,
  include_visa BOOLEAN DEFAULT true,
  include_insurance BOOLEAN DEFAULT true,
  include_tickets BOOLEAN DEFAULT true,
  include_transport BOOLEAN DEFAULT true,
  include_hotels BOOLEAN DEFAULT true,
  ziyarat_makkah BOOLEAN DEFAULT false,
  ziyarat_madinah BOOLEAN DEFAULT false,
  ziyarat_taif BOOLEAN DEFAULT false,
  ziyarat_badar BOOLEAN DEFAULT false,
  image_label TEXT NOT NULL,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create Inquiries Table
CREATE TABLE IF NOT EXISTS public.inquiries (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  type TEXT NOT NULL, -- 'contact' | 'custom_umrah' | 'visa_eligibility' | 'package_inquiry'
  details TEXT,
  status TEXT DEFAULT 'new', -- 'new' | 'contacted' | 'confirmed' | 'cancelled'
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- Allow public read access to packages
CREATE POLICY "Public Packages Read Policy" ON public.packages
  FOR SELECT USING (true);

-- Allow public insert access for inquiries
CREATE POLICY "Public Inquiries Insert Policy" ON public.inquiries
  FOR INSERT WITH CHECK (true);

-- Allow admin full access policies
CREATE POLICY "Admin Packages Full Access" ON public.packages
  FOR ALL USING (true);

CREATE POLICY "Admin Inquiries Full Access" ON public.inquiries
  FOR ALL USING (true);
