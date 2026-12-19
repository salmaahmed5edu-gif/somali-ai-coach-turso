import { route, send } from "../lib/http.js";
import { loadBundle } from "../lib/data.js";
import { clearSessionCookie } from "../lib/session.js";

// GET /api/me -> { user, profile, checklist, latestReport }   (401 if not signed in)
export default route({ methods: ["GET"] }, async (req, res, { uid }) => {
  const bundle = await loadBundle(uid);
  if (!bundle) { // cookie valid but user row gone
    clearSessionCookie(res);
    return send(res, 401, { error: "Not signed in" });
  }
  send(res, 200, bundle);
});
