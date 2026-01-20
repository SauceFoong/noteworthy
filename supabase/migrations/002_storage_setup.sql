-- Create storage buckets for PDFs and preview images
-- Note: Run this in the Supabase SQL Editor after creating the project

-- Create bucket for note PDFs (private - requires signed URLs)
INSERT INTO storage.buckets (id, name, public)
VALUES ('note-pdfs', 'note-pdfs', false)
ON CONFLICT (id) DO NOTHING;

-- Create bucket for preview images (public)
INSERT INTO storage.buckets (id, name, public)
VALUES ('note-previews', 'note-previews', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for note-pdfs bucket
-- Only authenticated users can upload PDFs
CREATE POLICY "Authenticated users can upload PDFs"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'note-pdfs');

-- Only authenticated users can update PDFs
CREATE POLICY "Authenticated users can update PDFs"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'note-pdfs');

-- Only authenticated users can delete PDFs
CREATE POLICY "Authenticated users can delete PDFs"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'note-pdfs');

-- Storage policies for note-previews bucket
-- Anyone can view preview images
CREATE POLICY "Anyone can view preview images"
ON storage.objects FOR SELECT
USING (bucket_id = 'note-previews');

-- Only authenticated users can upload preview images
CREATE POLICY "Authenticated users can upload previews"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'note-previews');

-- Only authenticated users can update preview images
CREATE POLICY "Authenticated users can update previews"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'note-previews');

-- Only authenticated users can delete preview images
CREATE POLICY "Authenticated users can delete previews"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'note-previews');

