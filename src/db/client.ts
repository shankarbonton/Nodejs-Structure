import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { DB_URL } from "../config/env";

const pool = new Pool({ connectionString: DB_URL });

export const db = drizzle(pool);