import { route, send } from "../../lib/http.js";
import { clearSessionCookie } from "../../lib/session.js";

// POST /api/auth/logout
export default route({ methods: ["POST"], auth: false }, async (req, res) => {
  clearSessionCookie(res);
  send(res, 200, { ok: true });
});
