// Mints a one-use Gemini Live ephemeral token. API key stays server-side.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: "GEMINI_API_KEY not set" });
  const now = Date.now();
  const body = {
    uses: 1,
    expire_time: new Date(now + 30 * 60 * 1000).toISOString(),
    new_session_expire_time: new Date(now + 2 * 60 * 1000).toISOString(),
  };
  let r = await fetch("https://generativelanguage.googleapis.com/v1alpha/auth_tokens", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify(body),
  });
  let text = await r.text();
  if (!r.ok) {
    // Fallback: key as query parameter
    r = await fetch("https://generativelanguage.googleapis.com/v1alpha/auth_tokens?key=" + encodeURIComponent(key), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    text = await r.text();
  }
  let data = {};
  try { data = JSON.parse(text); } catch (e) {}
  if (!r.ok || !data.name) {
    return res.status(502).json({ error: "token failed", status: r.status, detail: (data && data.error && data.error.message) || text.slice(0, 300) });
  }
  return res.status(200).json({ token: data.name, model: "models/gemini-3.1-flash-live-preview" });
}
