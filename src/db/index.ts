import { drizzle, PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";

let db: PostgresJsDatabase;

if (process.env.DATABASE_URL) {
  const queryClient = postgres(process.env.DATABASE_URL);
  db = drizzle(queryClient);
} else {
  console.error("DATABASE_URL is not set");
  // Create a proxy that throws helpful errors when methods are called
  db = new Proxy({} as PostgresJsDatabase, {
    get(_, prop) {
      return () => {
        throw new Error(
          `DATABASE_URL is not set. Cannot call db.${String(prop)}()`
        );
      };
    },
  });
}

export default db;
