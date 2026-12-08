/*
# Seed monochrome + impressionistic demo photos

1. Changes
- Adds demo rows to `photos` for the Monochrome and Impressionistic collections
  (real Pexels CDN URLs). Favorites will initially reuse selections from other
  collections marked with category 'favorites'.

2. Security
- No changes; policies and grants from the first migration remain in effect.
*/

INSERT INTO photos (title, category, location, subcollection, image_url, width, height, sort_order) VALUES
-- Monochrome
('Geometry in Light', 'monochrome', 'Berlin, Germany', 'Germany', 'https://images.pexels.com/photos/2667570/pexels-photo-2667570.jpeg?auto=compress&w=1260&h=750&dpr=1', 1260, 750, 10),
('Facade Patterns', 'monochrome', 'London, United Kingdom', 'Germany', 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&w=1260&h=750&dpr=1', 1260, 750, 20),
('Urban Lines', 'monochrome', 'Hamburg, Germany', 'Germany', 'https://images.pexels.com/photos/129731/pexels-photo-129731.jpeg?auto=compress&w=1260&h=750&dpr=1', 1260, 750, 30),
('Curves and Shadows', 'monochrome', 'Barcelona, Spain', 'Germany', 'https://images.pexels.com/photos/1838640/pexels-photo-1838640.jpeg?auto=compress&w=1260&h=750&dpr=1', 1260, 750, 40),
-- Impressionistic (soft, painterly light)
('Misty Morning on the Lake', 'impressionistic', 'Bavaria, Germany', 'Germany', 'https://images.pexels.com/photos/2686558/pexels-photo-2686558.jpeg?auto=compress&w=1260&h=750&dpr=1', 1260, 750, 10),
('Golden Fields at Dusk', 'impressionistic', 'Tuscany, Italy', 'Italy', 'https://images.pexels.com/photos/371589/pexels-photo-371589.jpeg?auto=compress&w=1260&h=750&dpr=1', 1260, 750, 20),
('Light Through the Fog', 'impressionistic', 'Black Forest, Germany', 'Germany', 'https://images.pexels.com/photos/157039/pexels-photo-157039.jpeg?auto=compress&w=1260&h=750&dpr=1', 1260, 750, 30),
('Pastel Sky over Water', 'impressionistic', 'Amalfi Coast, Italy', 'Italy', 'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&w=1260&h=750&dpr=1', 1260, 750, 40),
-- Favorites (curated selections)
('Dawn over the Dolomites (Favorite)', 'favorites', 'Dolomites, Italy', 'Italy', 'https://images.pexels.com/photos/18781953/pexels-photo-18781953.jpeg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200', 1200, 627, 10),
('Kinkaku-ji in Fall (Favorite)', 'favorites', 'Kyoto, Japan', 'Japan', 'https://images.pexels.com/photos/31008028/pexels-photo-31008028/free-photo-of-kinkaku-ji-temple-in-autumn-kyoto-japan.jpeg', 1200, 800, 20),
('The Great Wall at Dusk (Favorite)', 'favorites', 'Beijing, China', 'China', 'https://images.pexels.com/photos/25194148/pexels-photo-25194148.jpeg?cs=srgb&dl=pexels-robbymccullough-25194148.jpg&fm=jpg', 1200, 800, 30),
('Misty Morning on the Lake (Favorite)', 'favorites', 'Bavaria, Germany', 'Germany', 'https://images.pexels.com/photos/2686558/pexels-photo-2686558.jpeg?auto=compress&w=1260&h=750&dpr=1', 1260, 750, 40);