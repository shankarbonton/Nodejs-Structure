import 'dotenv/config';
import type { Config } from "drizzle-kit";

// export default {
//     schema: "./src/db/schema.ts",
//     out: "./drizzle",
//     driver: "pg",
//     dbCredentials: {
//         connectionString: process.env.DATABASE_URL!
//     }
// } satisfies Config;



export default {
    schema: "./src/db/schema.ts",
    out: "./drizzle",
    dialect: "postgresql",   // ✅ VERY IMPORTANT
    dbCredentials: {
        url: process.env.DATABASE_URL!   // ✅ use "url" not connectionString
    }
} satisfies Config;