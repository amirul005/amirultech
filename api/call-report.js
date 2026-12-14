// Emails Amirul a report after each website voice call.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const b = req.body || {};
  const h = req.headers || {};
  const country = h["x-vercel-ip-country"] || "unknown";
  const city = decodeURIComponent(h["x-vercel-ip-city"] || "unknown");
  const region = h["x-vercel-ip-country-region"] || "";
  const lines = [
    "New voice call on AmirulTech website",
    "",
    "Time: " + (b.startedAt || new Date().toISOString()),
    "Duration: " + (b.durationSec || 0) + " seconds",
    "Page: " + (b.page || "unknown"),
    "Visitor location: " + city + (region ? ", " + region : "") + ", " + country,
    "",
    "Conversation:",
    b.transcript || "(no transcript captured)",
  ];
  const r = await fetch("https://script.google.com/macros/s/AKfycbyCbPz2DlIT1FmPci3IU372pi32zijoa9njb5YuyUEGFMeWEfqzTEijKmXgvetfO6Zihw/exec", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      subject: "AmirulTech voice call report - " + country,
      message: lines.join("\n"),
    }),
  });
  const detail = (await r.text()).slice(0, 300);
  return res.status(r.ok ? 200 : 502).json({ ok: r.ok, status: r.status, detail });
}
