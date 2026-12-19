import { route, send, bad } from "../lib/http.js";
import { db } from "../lib/db.js";

const ROLES = ["it", "dev", "fin", "custom"];

// POST /api/cv  { role, customRole?, cvText, score }  ->  { ok, saved }
// Saves one CV analysis. A repeat of the latest identical analysis is not stored twice.
export default route({ methods: ["POST"] }, async (req, res, { uid, body }) => {
  const role = body.role;
  const cvText = String(body.cvText || "").trim();
  const customRole = role === "custom" ? String(body.customRole || "").trim().slice(0, 80) : null;
  const score = Math.round(Number(body.score));

  if (!ROLES.includes(role)) throw bad("Invalid role");
  if (cvText.length < 5 || cvText.length > 10000) throw bad("Invalid CV text");
  if (!Number.isFinite(score) || score < 0 || score > 100) throw bad("Invalid score");

  const last = (await db().execute({
    sql: "SELECT role, custom_role, cv_text, score FROM cv_reports WHERE user_id = ? ORDER BY id DESC LIMIT 1",
    args: [uid]
  })).rows[0];
  if (last && last.role === role && (last.custom_role || null) === customRole && last.cv_text === cvText && Number(last.score) === score) {
    return send(res, 200, { ok: true, saved: false });
  }

  await db().execute({
    sql: "INSERT INTO cv_reports (user_id, role, custom_role, cv_text, score) VALUES (?, ?, ?, ?, ?)",
    args: [uid, role, customRole, cvText, score]
  });
  send(res, 200, { ok: true, saved: true });
});
