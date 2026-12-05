GRANT INSERT ON public.booking_requests, public.custom_tour_requests, public.contact_messages TO anon, authenticated;
GRANT ALL ON public.booking_requests, public.custom_tour_requests, public.contact_messages TO service_role;
ALTER TABLE public.booking_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_tour_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit booking" ON public.booking_requests FOR INSERT TO anon, authenticated WITH CHECK (status = 'new');
CREATE POLICY "Anyone can submit custom" ON public.custom_tour_requests FOR INSERT TO anon, authenticated WITH CHECK (length(name) < 200);
CREATE POLICY "Anyone can submit contact" ON public.contact_messages FOR INSERT TO anon, authenticated WITH CHECK (length(message) < 5000);