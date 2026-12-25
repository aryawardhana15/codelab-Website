import { Op, QueryTypes, literal } from "sequelize";
import { randomUUID } from "crypto";
import Event from "../models/Event";
import sequelize from "../config/database";

interface MulterFile {
  originalname: string;
  buffer: Buffer;
  mimetype: string;
}

// Gambar event disimpan di database supaya tidak butuh layanan penyimpanan terpisah.
const IMAGE_PATH = "/api/events/images/";

export const uploadThumbnail = async (file: MulterFile): Promise<string> => {
  if (!/^image\/(png|jpe?g|webp|gif)$/.test(file.mimetype)) {
    throw new Error("Gambar harus berformat PNG, JPG, WEBP, atau GIF");
  }
  const id = randomUUID();
  await sequelize.query(
    "INSERT INTO event_images (id, mime_type, data) VALUES ($1, $2, $3)",
    { bind: [id, file.mimetype, file.buffer], type: QueryTypes.INSERT },
  );
  return `${IMAGE_PATH}${id}`;
};

export const getThumbnail = async (id: string) => {
  const rows = await sequelize.query<{ mime_type: string; data: Buffer }>(
    "SELECT mime_type, data FROM event_images WHERE id = $1",
    { bind: [id], type: QueryTypes.SELECT },
  );
  return rows[0] || null;
};

export const deleteThumbnail = async (url: string): Promise<void> => {
  if (!url.startsWith(IMAGE_PATH)) return;
  await sequelize.query("DELETE FROM event_images WHERE id = $1", {
    bind: [url.slice(IMAGE_PATH.length)],
    type: QueryTypes.DELETE,
  });
};

interface CreateEventInput {
  title: string;
  description: string;
  date?: string | Date | null;
  thumbnail_image_url?: string | null;
  meeting_url?: string | null;
  published: boolean;
}

interface UpdateEventInput {
  title?: string;
  description?: string;
  date?: string | Date | null;
  thumbnail_image_url?: string | null;
  meeting_url?: string | null;
  published?: boolean;
}

export const createEvent = async (input: CreateEventInput) => {
  const event = await Event.create({
    title: input.title,
    description: input.description,
    date: input.date ? new Date(input.date) : null,
    thumbnail_image_url: input.thumbnail_image_url ?? null,
    meeting_url: input.meeting_url ?? null,
    published: input.published,
  });
  return event;
};

export const updateEvent = async (eventId: number, input: UpdateEventInput) => {
  const event = await Event.findByPk(eventId);

  if (!event) {
    throw new Error("Event tidak ditemukan");
  }

  const payload: any = {};
  if (input.title !== undefined) payload.title = input.title;
  if (input.description !== undefined) payload.description = input.description;
  if (input.date !== undefined)
    payload.date = input.date ? new Date(input.date) : null;
  if (input.thumbnail_image_url !== undefined)
    payload.thumbnail_image_url = input.thumbnail_image_url;
  if (input.meeting_url !== undefined) payload.meeting_url = input.meeting_url;
  if (input.published !== undefined) payload.published = input.published;

  await event.update(payload);
  return event;
};

export const setEventPublished = async (
  eventId: number,
  published: boolean,
) => {
  const event = await Event.findByPk(eventId);

  if (!event) {
    throw new Error("Event tidak ditemukan");
  }

  await event.update({ published });
  return event;
};

export const deleteEvent = async (eventId: number) => {
  const event = await Event.findByPk(eventId);

  if (!event) {
    throw new Error("Event tidak ditemukan");
  }

  await event.destroy();
  return { message: "Event berhasil dihapus" };
};

export const getAllEvents = async (filters: {
  page?: number;
  limit?: number;
  onlyPublished?: boolean;
}) => {
  const { page = 1, limit = 20, onlyPublished = false } = filters;
  const offset = (page - 1) * limit;

  const { rows, count } = await Event.findAndCountAll({
    where: onlyPublished ? { published: true } : undefined,
    order: [
      [
        literal(
          `CASE WHEN "date" IS NOT NULL AND "date" >= NOW() THEN 0 ELSE 1 END`,
        ),
        "ASC",
      ],
      ["date", "ASC"],
      ["created_at", "DESC"],
    ],
    limit,
    offset,
  });

  return {
    events: rows,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(count / limit),
      totalEvents: count,
      limit,
    },
  };
};

export const getEventById = async (eventId: number) => {
  const event = await Event.findByPk(eventId);

  if (!event) {
    throw new Error("Event tidak ditemukan");
  }

  return event;
};

export const getNearestEvent = async () => {
  const now = new Date();

  const upcoming = await Event.findOne({
    where: {
      published: true,
      date: { [Op.gte]: now },
    },
    order: [["date", "ASC"]],
  });

  if (upcoming) return upcoming;

  // Fallback: newest published event by created_at
  const newest = await Event.findOne({
    where: { published: true },
    order: [["created_at", "DESC"]],
  });

  return newest;
};
