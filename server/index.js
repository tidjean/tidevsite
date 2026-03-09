require("dotenv").config({ quiet: true });

const path = require("path");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const nodemailer = require("nodemailer");

const app = express();
const PORT = Number(process.env.PORT || 8787);

app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(cors({ origin: true, credentials: false }));
app.use(express.json({ limit: "32kb" }));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, error: "Too many attempts. Try again later." }
});

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: Number(process.env.SMTP_PORT || 465),
  secure: String(process.env.SMTP_SECURE || "true") === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS_APP
  }
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/api/contact", contactLimiter, async (req, res) => {
  const { name, email, message, company, startedAt } = req.body || {};

  // Honeypot: silently accept bots to avoid probing.
  if (typeof company === "string" && company.trim().length > 0) {
    return res.json({ ok: true });
  }

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string" ||
    !emailRegex.test(email.trim())
  ) {
    return res.status(400).json({ ok: false, error: "Invalid form data." });
  }

  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanMessage = message.trim();

  if (cleanName.length < 2 || cleanName.length > 120) {
    return res.status(400).json({ ok: false, error: "Name is invalid." });
  }

  if (cleanMessage.length < 15 || cleanMessage.length > 4000) {
    return res.status(400).json({ ok: false, error: "Message is invalid." });
  }

  if (typeof startedAt !== "number" || Date.now() - startedAt < 3500) {
    return res.status(400).json({ ok: false, error: "Submission too fast." });
  }

  if (!process.env.SMTP_USER || !process.env.SMTP_PASS_APP) {
    return res.status(500).json({
      ok: false,
      error: "Email service is not configured on server."
    });
  }

  const to = process.env.CONTACT_TO || process.env.SMTP_USER;
  const subject = `[TiDeV] New contact from ${cleanName}`;

  const text = [
    `Name: ${cleanName}`,
    `Email: ${cleanEmail}`,
    "",
    "Message:",
    cleanMessage
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.5;">
      <h2>New contact request</h2>
      <p><strong>Name:</strong> ${cleanName}</p>
      <p><strong>Email:</strong> ${cleanEmail}</p>
      <p><strong>Message:</strong></p>
      <pre style="white-space: pre-wrap; background: #f6f8fa; padding: 12px; border-radius: 8px;">${cleanMessage}</pre>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"TiDeV Contact" <${process.env.SMTP_USER}>`,
      to,
      replyTo: cleanEmail,
      subject,
      text,
      html
    });

    return res.json({ ok: true });
  } catch (error) {
    console.error("contact send error", error);
    return res.status(500).json({ ok: false, error: "Could not send message." });
  }
});

// Serve the built client in production
const distDir = path.join(__dirname, "..", "dist");
app.use(express.static(distDir));
app.get("/{*splat}", (_req, res) => {
  res.sendFile(path.join(distDir, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
