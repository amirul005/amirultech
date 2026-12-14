// Mints a one-use Gemini Live ephemeral token. API key stays server-side.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: "GEMINI_API_KEY not set" });
  const now = Date.now();
  const r = await fetch("https://generativelanguage.googleapis.com/v1alpha/authTokens", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      uses: 1,
      expireTime: new Date(now + 30 * 60 * 1000).toISOString(),
      newSessionExpireTime: new Date(now + 2 * 60 * 1000).toISOString(),
    }),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok || !data.name) return res.status(502).json({ error: "token failed", detail: data });
  return res.status(200).json({ token: data.name, model: "models/gemini-3.1-flash-live-preview" });
}
