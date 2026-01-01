-- Create storage bucket for music files
INSERT INTO storage.buckets (id, name, public) 
VALUES ('music', 'music', true)
ON CONFLICT (id) DO NOTHING;

-- Allow authenticated users to upload to music bucket
CREATE POLICY "Admins can upload music files"
ON storage.objects
FOR INSERT
WITH CHECK (
  bucket_id = 'music' 
  AND has_role(auth.uid(), 'admin'::app_role)
);

-- Allow public read access to music files
CREATE POLICY "Music files are publicly accessible"
ON storage.objects
FOR SELECT
USING (bucket_id = 'music');

-- Allow admins to update music files
CREATE POLICY "Admins can update music files"
ON storage.objects
FOR UPDATE
USING (bucket_id = 'music' AND has_role(auth.uid(), 'admin'::app_role));

-- Allow admins to delete music files
CREATE POLICY "Admins can delete music files"
ON storage.objects
FOR DELETE
USING (bucket_id = 'music' AND has_role(auth.uid(), 'admin'::app_role));

-- Add audio_url column to playlist_songs table
ALTER TABLE public.playlist_songs 
ADD COLUMN IF NOT EXISTS audio_url TEXT;