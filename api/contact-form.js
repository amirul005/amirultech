// Receives Contact / Free Audit form submissions from the website and
// forwards them to Amirul's Google Apps Script mailer, which emails him.
// Set CONTACT_FORM_SCRIPT_URL in Vercel env vars to the deployed Apps
// Script web-app URL (ends with /exec). Placeholder below is replaced
// by the parent once the script is deployed if the env var is not used.
const SCRIPT_URL =
  process.env.CONTACT_FORM_SCRIPT_URL ||
  "https://script.google.com/macros/s/AKfycbwVlEPoBC2uDDrmAxqom4wmvQj3d65AvPaYDmUY3v1hXGeyqIT8n0JG49fogHkvHYaN/exec";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (v, max) => String(v == null ? "" : v).trim().slice(0, max);

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ success: false, error: "POST only" });

  const b = req.body || {};

  // Honeypot: real visitors never fill this hidden field.
  if (clean(b.website_hp, 200)) return res.status(200).json({ success: true });

  const formType = clean(b.form_type, 30) || "contact";
  const name = clean(b.name, 120);
  const email = clean(b.email, 200);
  const contactMethod = clean(b.contact_method, 40) || "Email";
  const whatsapp = clean(b.whatsapp, 40);
  // Free Audit via WhatsApp: the visitor may not have given an email.
  // Allow it empty when a WhatsApp number (≥7 digits) is present, so
  // Amirul still gets an email copy of the request.
  const whatsappAudit =
    formType === "free-audit" &&
    contactMethod.toLowerCase() === "whatsapp" &&
    whatsapp.replace(/\D/g, "").length >= 7;
  if (!name || (!EMAIL_RE.test(email) && !(whatsappAudit && !email))) {
    return res.status(400).json({ success: false, error: "Name and a valid email are required." });
  }

  let payload;
  if (formType === "free-audit") {
    const website = clean(b.website_url, 500);
    if (!website) return res.status(400).json({ success: false, error: "Website URL is required." });
    payload = {
      form_type: "free-audit",
      name,
      email,
      free_option: clean(b.free_option, 120) || "Free Website Audit",
      website_url: website,
      contact_method: contactMethod,
      whatsapp,
    };
  } else {
    const projectType = clean(b.project_type, 120);
    const message = clean(b.message, 5000);
    if (!projectType || !message) {
      return res.status(400).json({ success: false, error: "Project type and message are required." });
    }
    payload = {
      form_type: "contact",
      name,
      email,
      project_type: projectType,
      subject: clean(b.subject, 200),
      message,
    };
  }

  if (!/^https:\/\/script\.google\.com\//.test(SCRIPT_URL)) {
    return res.status(503).json({ success: false, error: "Form endpoint not configured yet." });
  }

  // Hard timeout so a visitor never hangs like FormSubmit did (60s+).
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const r = await fetch(SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
      redirect: "follow",
    });
    const data = await r.json().catch(() => ({}));
    if (r.ok && data.success) return res.status(200).json({ success: true });
    return res.status(502).json({ success: false, error: data.error || "Could not send. Please try again." });
  } catch (e) {
    return res.status(502).json({ success: false, error: "Could not send. Please try again." });
  } finally {
    clearTimeout(timer);
  }
}
