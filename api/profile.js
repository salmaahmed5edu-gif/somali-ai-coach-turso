import { route, send, bad } from "../lib/http.js";
import { db } from "../lib/db.js";

const ROLES = ["it", "dev", "fin", "custom"];
const LANGS = ["both", "en", "so"];

// Body key -> { column, validator returning the DB value or throwing }
const FIELDS = {
  goal:            { col: "goal",             v: (x) => str(x, 1, 120) },
  interviewType:   { col: "interview_type",   v: (x) => str(x, 1, 60) },
  timeline:        { col: "timeline",         v: (x) => str(x, 1, 60) },
  role:            { col: "role",             v: (x) => oneOf(x, ROLES) },
  lang:            { col: "lang",             v: (x) => oneOf(x, LANGS) },
  bilingual:       { col: "bilingual",        v: bool },
  saveProgress:    { col: "save_progress",    v: bool },
  wizardCompleted: { col: "wizard_completed", v: bool }
};

function str(x, min, max) {
  if (typeof x !== "string" || x.trim().length < min || x.length > max) throw bad("Invalid text value");
  return x.trim();
}
function oneOf(x, list) { if (!list.includes(x)) throw bad("Invalid option"); return x; }
function bool(x) { if (typeof x !== "boolean") throw bad("Invalid boolean"); return x ? 1 : 0; }

// PUT /api/profile  { name?, goal?, interviewType?, timeline?, role?, lang?, bilingual?, saveProgress?, wizardCompleted? }
export default route({ methods: ["PUT"] }, async (req, res, { uid, body }) => {
  const stmts = [{ sql: "INSERT OR IGNORE INTO user_profiles (user_id) VALUES (?)", args: [uid] }];

  if (body.name !== undefined) {
    const name = str(body.name, 2, 80);
    stmts.push({ sql: "UPDATE users SET name = ? WHERE id = ?", args: [name, uid] });
  }

  const sets = [];
  const args = [];
  for (const [key, { col, v }] of Object.entries(FIELDS)) {
    if (body[key] !== undefined) { sets.push(`${col} = ?`); args.push(v(body[key])); }
  }
  if (sets.length) {
    stmts.push({
      sql: `UPDATE user_profiles SET ${sets.join(", ")}, updated_at = datetime('now') WHERE user_id = ?`,
      args: [...args, uid]
    });
  }

  await db().batch(stmts, "write");
  send(res, 200, { ok: true });
});
