import { route, send, bad } from "../../lib/http.js";
import { checkOtp, setSessionCookie } from "../../lib/session.js";
import { db } from "../../lib/db.js";
import { loadBundle } from "../../lib/data.js";

// POST /api/auth/verify  { name, email, code, challenge }  ->  session bundle (+ sets httpOnly cookie)
export default route({ methods: ["POST"], auth: false }, async (req, res, { body }) => {
  const name = String(body.name || "").trim().slice(0, 80);
  const email = String(body.email || "").trim().toLowerCase();
  if (!checkOtp(body.challenge, email, String(body.code || "").trim())) {
    throw bad("Invalid or expired code");
  }

  // Upsert user. Existing users keep their stored name.
  await db().execute({
    sql: `INSERT INTO users (email, name, last_login_at) VALUES (?, ?, datetime('now'))
          ON CONFLICT(email) DO UPDATE SET last_login_at = datetime('now')`,
    args: [email, name]
  });
  const row = (await db().execute({ sql: "SELECT id FROM users WHERE email = ?", args: [email] })).rows[0];
  const uid = Number(row.id);
  await db().execute({ sql: "INSERT OR IGNORE INTO user_profiles (user_id) VALUES (?)", args: [uid] });

  setSessionCookie(res, uid);
  send(res, 200, await loadBundle(uid));
});
