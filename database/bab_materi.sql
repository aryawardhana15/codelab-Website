-- Bab untuk mengelompokkan materi di dalam kursus
ALTER TABLE materials ADD COLUMN IF NOT EXISTS chapter VARCHAR(120);
