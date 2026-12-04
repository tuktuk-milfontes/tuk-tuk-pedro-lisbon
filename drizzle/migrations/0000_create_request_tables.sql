CREATE TABLE public.booking_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  tour text NOT NULL,
  preferred_date date NOT NULL,
  preferred_time text NOT NULL,
  passengers int NOT NULL,
  language text NOT NULL,
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  hotel_pickup boolean NOT NULL DEFAULT false,
  pickup_location text,
  notes text,
  site_language text NOT NULL DEFAULT 'pt',
  status text NOT NULL DEFAULT 'new'
);
GRANT ALL ON public.booking_requests TO service_role;
ALTER TABLE public.booking_requests ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.custom_tour_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  duration text NOT NULL,
  places text NOT NULL,
  passengers int NOT NULL,
  language text NOT NULL,
  preferred_date date NOT NULL,
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  notes text,
  site_language text NOT NULL DEFAULT 'pt'
);
GRANT ALL ON public.custom_tour_requests TO service_role;
ALTER TABLE public.custom_tour_requests ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  message text NOT NULL,
  site_language text NOT NULL DEFAULT 'pt'
);
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;