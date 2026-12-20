SELECT * FROM family;

-- sequel number = previous sequel number + 1, until the box office says otherwise
INSERT INTO movies (title)
SELECT 'Fast & Furious ' || (MAX(number) + 1) FROM movies;
