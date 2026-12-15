
CREATE DATABASE IF NOT EXISTS travelquest_db;

USE travelquest_db;

-- Hibernate creates the tables from the Java entities.
-- This script inserts sample attraction data.

INSERT INTO place
    (name, city, country, category, description, image_url)
SELECT
    'Eiffel Tower',
    'Paris',
    'France',
    'Landmark',
    'The Eiffel Tower is one of the most famous landmarks in Paris.',
    'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80'
WHERE NOT EXISTS (
    SELECT 1 FROM place WHERE name = 'Eiffel Tower'
);

INSERT INTO place
    (name, city, country, category, description, image_url)
SELECT
    'Mount Fuji',
    'Japan',
    'Japan',
    'Nature',
    'Mount Fuji is the highest mountain in Japan and a famous natural landmark.',
    'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=800&q=80'
WHERE NOT EXISTS (
    SELECT 1 FROM place WHERE name = 'Mount Fuji'
);

INSERT INTO place
    (name, city, country, category, description, image_url)
SELECT
    'Tokyo Tower',
    'Tokyo',
    'Japan',
    'Landmark',
    'Tokyo Tower is a famous observation and communications tower in Tokyo.',
    'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=800&q=80'
WHERE NOT EXISTS (
    SELECT 1 FROM place WHERE name = 'Tokyo Tower'
);

SELECT * FROM place;
SELECT * FROM bucket_list_item;


UPDATE place
SET category = 'Landmark'
WHERE id = 2;

UPDATE place
SET category = 'Mountain'
WHERE id = 3;

UPDATE place
SET category = 'Tower'
WHERE id = 4;

SELECT id, name, city, country, category
FROM place;