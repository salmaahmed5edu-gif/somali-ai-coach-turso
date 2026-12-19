import crypto from "node:crypto";

const SESSION_MAX_AGE_S = 60 * 60 * 24 * 30; // 30 days
const OTP_MAX_AGE_MS = 10 * 60 * 1000;       // 10 minutes

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) throw new Error("SESSION_SECRET must be set (32+ characters)");
  return s;
}

const hmac = (str) => crypto.createHmac("sha256", secret()).update(str).digest("base64url");

function safeEqual(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

/** Sign a small JSON payload -> "<base64url body>.<signature>" */
export function signToken(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${body}.${hmac(body)}`;
}

/** Verify signature, expiry and token type. Returns payload or null. */
export function verifyToken(token, type) {
  if (!token || typeof token !== "string") return null;
  const [body, sig] = token.split(".");
  if (!body || !sig || !safeEqual(sig, hmac(body))) return null;
  try {
    const p = JSON.parse(Buffer.from(body, "base64url").toString());
    if (p.t !== type || !p.exp || p.exp < Date.now()) return null;
    return p;
  } catch {
    return null;
  }
}

// ---- Session cookie -------------------------------------------------------

function cookieFlags(maxAge) {
  return `HttpOnly; SameSite=Lax; Path=/; Max-Age=${maxAge}${process.env.VERCEL || process.env.NODE_ENV === "production" ? "; Secure" : ""}`;
}

export function setSessionCookie(res, userId) {
  const token = signToken({ t: "sess", uid: userId, exp: Date.now() + SESSION_MAX_AGE_S * 1000 });
  res.setHeader("Set-Cookie", `sid=${token}; ${cookieFlags(SESSION_MAX_AGE_S)}`);
}

export function clearSessionCookie(res) {
  res.setHeader("Set-Cookie", `sid=; ${cookieFlags(0)}`);
}

/** Returns the signed-in user id, or null. */
export function getUserId(req) {
  const raw = req.headers.cookie || "";
  const match = raw.split(";").map((c) => c.trim()).find((c) => c.startsWith("sid="));
  const p = verifyToken(match ? match.slice(4) : "", "sess");
  return p ? p.uid : null;
}

// ---- One-time code (stateless, signed challenge — no extra DB table) -------

const codeHash = (email, code) => hmac(`otp:${email}:${code}`);

export function createOtpChallenge(email) {
  const code = String(crypto.randomInt(100000, 1000000));
  const challenge = signToken({ t: "otp", email, h: codeHash(email, code), exp: Date.now() + OTP_MAX_AGE_MS });
  return { code, challenge };
}

export function checkOtp(challenge, email, code) {
  const p = verifyToken(challenge, "otp");
  return !!p && p.email === email && safeEqual(p.h, codeHash(email, String(code)));
}
