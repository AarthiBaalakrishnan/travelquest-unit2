CREATE DATABASE travelquest_db;
SHOW DATABASES;
USE travelquest_db;

SELECT * FROM place;

USE travelquest_db;

INSERT INTO place (name, city, country, description, image_url)
VALUES
(
    'Mount Fuji',
    'Japan',
    'Japan',
    'The highest mountain in Japan.',
    'https://example.com/fuji.jpg'
),
(
    'Tokyo Tower',
    'Tokyo',
    'Japan',
    'A famous landmark in Tokyo.',
    'https://example.com/tokyo.jpg'
);

DESCRIBE place;

USE travelquest_db;

INSERT INTO place (name, city, country, description, image_url)
VALUES
(
    'Mount Fuji',
    'Japan',
    'Japan',
    'The highest mountain in Japan.',
    'https://example.com/fuji.jpg'
),
(
    'Tokyo Tower',
    'Japan',
    'Japan',
    'A famous landmark in Tokyo.',
    'https://example.com/tokyo.jpg'
);

SELECT * FROM place;

DELETE FROM place
WHERE id IN (5, 6, 7, 8);

SELECT * FROM place;

USE travelquest_db;

SELECT id, name, city, country
FROM place
ORDER BY id;

USE travelquest_db;

SHOW TABLES;

SELECT * FROM bucket_list_item;