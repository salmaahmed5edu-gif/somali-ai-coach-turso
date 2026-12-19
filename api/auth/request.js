import { route, send, bad } from "../../lib/http.js";
import { createOtpChallenge } from "../../lib/session.js";
import { deliverOtp } from "../../lib/otp.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/auth/request  { name, email }  ->  { challenge, demoCode? }
export default route({ methods: ["POST"], auth: false }, async (req, res, { body }) => {
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  if (name.length < 2 || name.length > 80) throw bad("Invalid name");
  if (!EMAIL_RE.test(email) || email.length > 254) throw bad("Invalid email");

  const { code, challenge } = createOtpChallenge(email);
  const delivered = await deliverOtp(email, code);
  send(res, 200, { challenge, ...delivered });
});
