// Local dev server: serves /public and mounts the SAME handlers Vercel runs from /api.
// (On Vercel this file is not used.)
import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("./public/", import.meta.url));
const PORT = process.env.PORT || 3000;

const routes = {
  "/api/auth/request": () => import("./api/auth/request.js"),
  "/api/auth/verify": () => import("./api/auth/verify.js"),
  "/api/auth/logout": () => import("./api/auth/logout.js"),
  "/api/me": () => import("./api/me.js"),
  "/api/profile": () => import("./api/profile.js"),
  "/api/cv": () => import("./api/cv.js"),
  "/api/checklist": () => import("./api/checklist.js")
};
const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml", ".ico": "image/x-icon" };

http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");

  if (routes[pathname]) {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    try { req.body = chunks.length ? JSON.parse(Buffer.concat(chunks).toString()) : {}; } catch { req.body = {}; }
    return (await routes[pathname]()).default(req, res);
  }

  const rel = pathname === "/" ? "index.html" : normalize(pathname).replace(/^(\.\.[/\\])+/, "");
  try {
    const data = await readFile(join(ROOT, rel));
    res.setHeader("Content-Type", MIME[extname(rel)] || "application/octet-stream");
    res.end(data);
  } catch {
    res.statusCode = 404;
    res.end("Not found");
  }
}).listen(PORT, () => console.log(`http://localhost:${PORT}`));
