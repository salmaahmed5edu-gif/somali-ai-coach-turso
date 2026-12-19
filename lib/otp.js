/**
 * Delivers the one-time code.
 *
 * DEMO mode (DEMO_OTP != "false"): returns the code so the UI can display it,
 * exactly like the original localStorage demo. ANYONE can then sign in as ANY email.
 *
 * For production set DEMO_OTP=false and implement the email/SMS call below
 * (Resend, Postmark, Twilio, ...). Never return the code to the browser in production.
 */
export async function deliverOtp(email, code) {
  if (process.env.DEMO_OTP !== "false") return { demoCode: code };
  throw Object.assign(new Error("Real OTP delivery is not configured (see lib/otp.js)"), { status: 501 });
}
