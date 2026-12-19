import { route, send, bad } from "../lib/http.js";
import { db } from "../lib/db.js";

// PUT /api/checklist  { total, checked: [0,2] }
// Replaces the full checklist state: items 0..total-1 are stored, checked ones = 1.
export default route({ methods: ["PUT"] }, async (req, res, { uid, body }) => {
  const total = Number(body.total);
  const checked = Array.isArray(body.checked) ? body.checked.map(Number) : null;
  if (!Number.isInteger(total) || total < 1 || total > 50) throw bad("Invalid total");
  if (!checked || checked.some((i) => !Number.isInteger(i) || i < 0 || i >= total)) throw bad("Invalid checked list");

  const on = new Set(checked);
  const stmts = [];
  for (let i = 0; i < total; i++) {
    stmts.push({
      sql: `INSERT INTO checklist_items (user_id, item_idx, checked) VALUES (?, ?, ?)
            ON CONFLICT(user_id, item_idx) DO UPDATE SET checked = excluded.checked, updated_at = datetime('now')`,
      args: [uid, i, on.has(i) ? 1 : 0]
    });
  }
  await db().batch(stmts, "write");
  send(res, 200, { ok: true });
});
