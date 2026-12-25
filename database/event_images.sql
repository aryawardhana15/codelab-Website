-- Gambar event (menggantikan penyimpanan MinIO)
CREATE TABLE IF NOT EXISTS event_images (
  id UUID PRIMARY KEY,
  mime_type VARCHAR(50) NOT NULL,
  data BYTEA NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
