/*
# Remove location column; add iPhone & Video categories; extend subcollections

1. Schema changes
- `photos`: drops the `location` column (no longer displayed anywhere on the site).
  Values were only demo labels; nothing is lost from the live site experience.

2. Data changes
- Old 'favorites' demo rows are removed (the Favorites menu item was replaced
  by iPhone and Video).
- Adds one demo row each for the new 'iphone' and 'video' categories so the new
  gallery tabs are not empty.

3. Security
- No changes; existing RLS policies and grants continue to apply.
*/

ALTER TABLE photos DROP COLUMN IF EXISTS location;

DELETE FROM photos WHERE category = 'favorites';

INSERT INTO photos (title, category, subcollection, image_url, width, height, sort_order) VALUES
('City Nights, Handheld', 'iphone', 'Taiwan', 'https://images.pexels.com/photos/2775196/pexels-photo-2775196.jpeg?auto=compress&w=1260&h=750&dpr=1', 1260, 750, 10),
('Coastal Waves in Motion', 'video', 'Taiwan', 'https://images.pexels.com/photos/1581639/pexels-photo-1581639.jpeg?auto=compress&w=1260&h=750&dpr=1', 1260, 750, 10);