import pkg from "pg";
import dotenv from "dotenv";
dotenv.config();

const { Pool } = pkg;

/*
  Creates a connection pool to Neon PostgreSQL.
  Make sure to set DATABASE_URL in StackBlitz environment variables.
*/
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});
