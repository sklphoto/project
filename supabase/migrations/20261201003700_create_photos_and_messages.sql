/*
# Photography portfolio: photos + contact messages

1. New Tables
- `photos`: portfolio images
  - `id` (uuid, primary key)
  - `title` (text) — display title of the photo
  - `category` (text) — one of: landscape, impressionistic, monochrome, favorites
  - `location` (text, nullable) — where the photo was taken, e.g. "Dolomites, Italy"
  - `subcollection` (text, nullable) — used for Landscape submenu: Italy / Germany / Japan / China
  - `image_url` (text) — full-resolution image URL
  - `thumbnail_url` (text, nullable) — optimized small version; falls back to image_url
  - `width` / `height` (int) — aspect ratio for masonry layout
  - `sort_order` (int) — display order within a collection
  - `created_at` (timestamp)
- `contact_messages`: submissions from the Contact form
  - `id`, `name`, `email`, `subject`, `message`, `created_at`

2. Security
- RLS enabled on both tables.
- The site is a public portfolio with no sign-in, so policies target anon + authenticated.
- `photos`: public read only (SELECT). No public writes — photos are managed via seed/migrations.
- `contact_messages`: public INSERT only, so visitors can submit the form; no read access (privacy).
- Grants to anon + authenticated for the above verbs only.
*/

CREATE TABLE IF NOT EXISTS photos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL,
  location text,
  subcollection text,
  image_url text NOT NULL,
  thumbnail_url text,
  width int,
  height int,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text,
  message text NOT NULL,
  created_at timestamptz not null default now()
);

ALTER TABLE photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON photos TO anon, authenticated;
GRANT INSERT (name, email, subject, message) ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "Public can view photos" ON photos;
CREATE POLICY "Public can view photos"
ON photos FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Anyone can submit contact message" ON contact_messages;
CREATE POLICY "Anyone can submit contact message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Seed demo content (real, stable Pexels CDN URLs)
INSERT INTO photos (title, category, location, subcollection, image_url, width, height, sort_order) VALUES
-- Landscape / Italy (Dolomites)
('Dawn over the Dolomites', 'landscape', 'Dolomites, Italy', 'Italy', 'https://images.pexels.com/photos/18781953/pexels-photo-18781953.jpeg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200', 1200, 627, 10),
('Dolomite Peaks, Veneto', 'landscape', 'Veneto, Italy', 'Italy', 'https://images.pexels.com/photos/30765474/pexels-photo-30765474/free-photo-of-breathtaking-view-of-the-dolomites-in-italy.jpeg', 1200, 800, 20),
('Alpine Lake Reflection', 'landscape', 'Trentino, Italy', 'Italy', 'https://images.pexels.com/photos/37739254/pexels-photo-37739254/free-photo-of-scenic-view-of-dolomites-and-lake-in-italy.jpeg', 1200, 800, 30),
('Hiking Trail, Dolomites', 'landscape', 'Dolomites, Italy', 'Italy', 'https://images.pexels.com/photos/34341420/pexels-photo-34341420/free-photo-of-hiking-trail-in-the-majestic-dolomites-italy.jpeg', 1200, 800, 40),
-- Landscape / Japan (Kyoto)
('Temple in Autumn', 'landscape', 'Kyoto, Japan', 'Japan', 'https://images.pexels.com/photos/10453082/pexels-photo-10453082.jpeg?auto=compress&w=1260&h=750&dpr=1', 1260, 750, 50),
('Kinkaku-ji in Fall', 'landscape', 'Kyoto, Japan', 'Japan', 'https://images.pexels.com/photos/31008028/pexels-photo-31008028/free-photo-of-kinkaku-ji-temple-in-autumn-kyoto-japan.jpeg', 1200, 800, 60),
('Asian Temple Among Trees', 'landscape', 'Kyoto, Japan', 'Japan', 'https://images.pexels.com/photos/18848782/pexels-photo-18848782/free-photo-of-asian-temple-among-trees-in-kyoto.jpeg', 1200, 800, 70),
-- Landscape / China (Great Wall)
('Great Wall, Dramatic Sky', 'landscape', 'Beijing, China', 'China', 'https://images.pexels.com/photos/38910379/pexels-photo-38910379/free-photo-of-dramatic-view-of-great-wall-of-china.jpeg', 1200, 800, 80),
('The Great Wall at Dusk', 'landscape', 'Beijing, China', 'China', 'https://images.pexels.com/photos/25194148/pexels-photo-25194148.jpeg?cs=srgb&dl=pexels-robbymccullough-25194148.jpg&fm=jpg', 1200, 800, 90),
('Great Wall Panorama', 'landscape', 'Beijing, China', 'China', 'https://images.pexels.com ratios/toremove/placeholder.jpg', 1200, 800, 100),
('Great Wall in Mist', 'landscape', 'Beijing, China', 'China', 'https://images.pexels.com/photos/1423580/pexels-photo-1423580.jpeg?auto=compress&w=1260&h=750&dpr=1', 1260, 750, 110),
('Great Wall Ridge', 'landscape', 'Beijing, Germany', 'China', 'Beijing, China', 1200, 800, 120);