import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { db } from "../lib/db.js";

const sql = readFileSync(fileURLToPath(new URL("../db/schema.sql", import.meta.url)), "utf8");
await db().executeMultiple(sql);
console.log("✓ Schema applied");
