import { db } from "./db.js";

/** Everything the frontend needs to restore a session in one round-trip. */
export async function loadBundle(uid) {
  const [u, p, c, r] = await db().batch(
    [
      { sql: "SELECT id, name, email FROM users WHERE id = ?", args: [uid] },
      { sql: "SELECT goal, interview_type, timeline, role, lang, bilingual, save_progress, wizard_completed FROM user_profiles WHERE user_id = ?", args: [uid] },
      { sql: "SELECT item_idx FROM checklist_items WHERE user_id = ? AND checked = 1 ORDER BY item_idx", args: [uid] },
      { sql: "SELECT role, custom_role, cv_text, score, created_at FROM cv_reports WHERE user_id = ? ORDER BY id DESC LIMIT 1", args: [uid] }
    ],
    "read"
  );
  const user = u.rows[0];
  if (!user) return null;
  const pr = p.rows[0];
  const rep = r.rows[0];
  return {
    user: { id: Number(user.id), name: user.name, email: user.email },
    profile: pr && {
      goal: pr.goal,
      interviewType: pr.interview_type,
      timeline: pr.timeline,
      role: pr.role,
      lang: pr.lang,
      bilingual: !!pr.bilingual,
      saveProgress: !!pr.save_progress,
      wizardCompleted: !!pr.wizard_completed
    },
    checklist: c.rows.map((row) => Number(row.item_idx)),
    latestReport: rep && {
      role: rep.role,
      customRole: rep.custom_role || "",
      cvText: rep.cv_text,
      score: Number(rep.score),
      createdAt: rep.created_at
    }
  };
}
