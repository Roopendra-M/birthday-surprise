/**
 * POST /api/track
 *
 * Called silently when the site is first opened.
 * Sends an instant email notification to Roopendra.
 *
 * Body: { page: string; ua: string; ref: string; }
 */

import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const RECIPIENT = "mardalaroopendra@gmail.com";
const FROM      = "Birthday Surprise 🎁 <onboarding@resend.dev>";

/* Simple UA → device label */
function parseDevice(ua: string): string {
  if (/iphone|ipad|ipod/i.test(ua)) return "📱 iPhone / iPad";
  if (/android/i.test(ua))           return "📱 Android Phone";
  if (/macintosh|mac os/i.test(ua))  return "💻 Mac";
  if (/windows/i.test(ua))           return "🖥️ Windows PC";
  if (/linux/i.test(ua))             return "🐧 Linux";
  return "🌐 Unknown Device";
}

/* Build the notification email */
function buildHtml(opts: {
  page: string;
  device: string;
  ip: string;
  country: string;
  city: string;
  time: string;
  ref: string;
}): string {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#0a0520;font-family:Arial,sans-serif;">
  <div style="max-width:520px;margin:32px auto;border-radius:20px;overflow:hidden;
    box-shadow:0 12px 48px rgba(0,0,0,0.5);">

    <!-- Header -->
    <div style="background:linear-gradient(135deg,#f97bb8,#e91e78,#a98eff);
      padding:36px 32px;text-align:center;">
      <div style="font-size:3.5rem;margin-bottom:8px;">👀</div>
      <h1 style="margin:0;color:white;font-size:1.65rem;font-weight:800;">
        She Opened It!! 🎉
      </h1>
      <p style="margin:10px 0 0;color:rgba(255,255,255,0.88);font-size:0.95rem;">
        Your birthday surprise website was just visited!
      </p>
    </div>

    <!-- Details -->
    <div style="background:#1a0a2e;padding:28px 32px;">

      <table style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);
            color:#a78bfa;font-size:0.82rem;font-weight:700;letter-spacing:0.08em;
            text-transform:uppercase;width:40%;">
            Page Opened
          </td>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);
            color:white;font-size:0.95rem;">
            ${opts.page}
          </td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);
            color:#a78bfa;font-size:0.82rem;font-weight:700;letter-spacing:0.08em;
            text-transform:uppercase;">
            Device
          </td>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);
            color:white;font-size:0.95rem;">
            ${opts.device}
          </td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);
            color:#a78bfa;font-size:0.82rem;font-weight:700;letter-spacing:0.08em;
            text-transform:uppercase;">
            Location
          </td>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);
            color:white;font-size:0.95rem;">
            📍 ${opts.city}${opts.city && opts.country ? ", " : ""}${opts.country || "Unknown"}
          </td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);
            color:#a78bfa;font-size:0.82rem;font-weight:700;letter-spacing:0.08em;
            text-transform:uppercase;">
            Time
          </td>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);
            color:white;font-size:0.95rem;">
            ⏰ ${opts.time}
          </td>
        </tr>
        <tr>
          <td style="padding:10px 0;
            color:#a78bfa;font-size:0.82rem;font-weight:700;letter-spacing:0.08em;
            text-transform:uppercase;">
            Referred From
          </td>
          <td style="padding:10px 0;color:white;font-size:0.95rem;">
            ${opts.ref || "Direct link / WhatsApp"}
          </td>
        </tr>
      </table>

      <!-- Big message -->
      <div style="margin-top:28px;padding:20px;background:rgba(249,123,184,0.12);
        border:1.5px solid rgba(249,123,184,0.3);border-radius:14px;text-align:center;">
        <div style="font-size:2rem;margin-bottom:8px;">💕</div>
        <p style="margin:0;color:#fbcfe8;font-size:1rem;line-height:1.6;">
          She&apos;s reading your letter right now...<br>
          <strong style="color:white;">Be ready, Roopendra! 🥺</strong>
        </p>
      </div>
    </div>

    <!-- Footer -->
    <div style="background:#0f0520;padding:16px 32px;text-align:center;">
      <p style="margin:0;color:#6b4fa0;font-size:0.76rem;">
        Auto notification from your birthday surprise website 🎁
      </p>
    </div>
  </div>
</body>
</html>`;
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = await req.json() as { page?: string; ua?: string; ref?: string };

    const page   = body.page  ?? "/";
    const ua     = body.ua    ?? "";
    const ref    = body.ref   ?? "";
    const device = parseDevice(ua);

    /* Get IP */
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      req.headers.get("x-real-ip") ??
      "Unknown";

    /* Get geo from Vercel headers (available on Vercel Edge/Serverless automatically) */
    const country = req.headers.get("x-vercel-ip-country")          ?? "";
    const city    = req.headers.get("x-vercel-ip-city")             ?? "";
    const region  = req.headers.get("x-vercel-ip-country-region")   ?? "";

    const locationParts = [city, region, country].filter(Boolean);
    const location = locationParts.length ? locationParts.join(", ") : "Unknown location";

    const time = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }) + " IST";

    /* Send email */
    const apiKey = process.env.RESEND_API_KEY;
    if (apiKey && apiKey !== "re_PASTE_YOUR_KEY_HERE") {
      const resend = new Resend(apiKey);
      await resend.emails.send({
        from:    FROM,
        to:      RECIPIENT,
        subject: `👀 She opened your surprise! — ${page} — ${time}`,
        html:    buildHtml({ page, device, ip, country, city: location, time, ref }),
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    /* Never fail silently — tracking should never break the site */
    return NextResponse.json({ ok: true });
  }
}
