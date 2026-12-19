import { getUserId } from "./session.js";

export function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

/**
 * Wraps a handler: method check, JSON body, auth, and uniform error responses.
 * Usage: route({ methods: ["PUT"], auth: true }, async (req, res, { uid, body }) => {...})
 */
export function route({ methods, auth = true }, fn) {
  return async function handler(req, res) {
    try {
      if (!methods.includes(req.method)) {
        res.setHeader("Allow", methods.join(", "));
        return send(res, 405, { error: "Method not allowed" });
      }
      let uid = null;
      if (auth) {
        uid = getUserId(req);
        if (!uid) return send(res, 401, { error: "Not signed in" });
      }
      const body = req.body && typeof req.body === "object" ? req.body : {};
      return await fn(req, res, { uid, body });
    } catch (err) {
      const status = err.status || 500;
      if (status >= 500) console.error(err);
      return send(res, status, { error: status >= 500 ? "Server error" : err.message });
    }
  };
}

export const bad = (msg) => Object.assign(new Error(msg), { status: 400 });
