import { createClient } from "@libsql/client";

let client;

/** Lazily-created Turso client. Credentials come ONLY from server env vars. */
export function db() {
  if (!client) {
    const url = process.env.TURSO_DATABASE_URL;
    if (!url) throw new Error("TURSO_DATABASE_URL is not set");
    client = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN });
  }
  return client;
}
