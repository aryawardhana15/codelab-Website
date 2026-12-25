const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

const SEED_PASSWORD = process.env.SEED_PASSWORD;
if (!SEED_PASSWORD) {
  console.error('Isi SEED_PASSWORD dulu sebelum menjalankan skrip ini.');
  process.exit(1);
}

dotenv.config();

async function fixAdminPassword() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME
  });

  // Generate proper bcrypt hash
  const hash = await bcrypt.hash(SEED_PASSWORD, 10);
  
  await conn.execute(
    "UPDATE users SET password = ? WHERE email = 'admin@codelab.com'",
    [hash]
  );
  
  console.log('✅ Admin password updated successfully!');
  console.log('📧 Email: admin@codelab.com');
  console.log('🔑 Password: sesuai SEED_PASSWORD');
  
  await conn.end();
}

fixAdminPassword().catch(console.error);
