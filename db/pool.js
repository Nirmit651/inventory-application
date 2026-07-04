const { Pool } = require("pg");

const connectionString = process.env.DATABASE_URL;
const ssl = process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false;

module.exports = connectionString
  ? new Pool({
      connectionString,
      ssl,
    })
  : new Pool({
      host: process.env.PGHOST || "localhost",
      user: process.env.PGUSER,
      database: process.env.PGDATABASE || "inventory_application",
      password: process.env.PGPASSWORD,
      port: Number(process.env.PGPORT || 5432),
      ssl,
    });
