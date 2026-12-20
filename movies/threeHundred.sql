SELECT COUNT(*) FROM spartans;
-- 300

INSERT INTO persians (name)
SELECT 'immortal' FROM generate_series(1, 1000000);

DELETE FROM persians WHERE pushed_into_the_pit = true; -- THIS. IS. SPARTA!
