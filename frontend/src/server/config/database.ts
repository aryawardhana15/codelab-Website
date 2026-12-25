import { Sequelize } from "sequelize";
import pg from "pg";

// Koneksi database. Isi DATABASE_URL (misalnya dari Neon) di pengaturan hosting.
// Parameter seperti ?sslmode=require dibuang karena SSL sudah diatur di bawah.
const url = (process.env.DATABASE_URL || "postgres://localhost:5432/codelab_db").split("?")[0];
const isLocal = /@?(localhost|127\.0\.0\.1|db)[:/]/.test(url);

const sequelize = new Sequelize(url, {
  dialect: "postgres",
  dialectModule: pg,
  dialectOptions: isLocal ? {} : { ssl: { require: true, rejectUnauthorized: true } },
  logging: false,
  // Server gratis berjalan per permintaan, jadi koneksi dibuat sedikit dan cepat dilepas.
  pool: { max: 3, min: 0, acquire: 20000, idle: 3000, evict: 1000 },
});

export default sequelize;
