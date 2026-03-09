interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  company?: unknown;
  startedAt?: unknown;
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8"
    }
  });
}

export const onRequestPost: PagesFunction<{
  RESEND_API_KEY?: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
}> = async ({ request, env }) => {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return json({ ok: false, error: "Invalid JSON body." }, 400);
  }

  const { name, email, message, company, startedAt } = body;

  // Honeypot: silently accept bot-like payloads.
  if (typeof company === "string" && company.trim().length > 0) {
    return json({ ok: true });
  }

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string" ||
    !emailRegex.test(email.trim())
  ) {
    return json({ ok: false, error: "Invalid form data." }, 400);
  }

  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanMessage = message.trim();

  if (cleanName.length < 2 || cleanName.length > 120) {
    return json({ ok: false, error: "Name is invalid." }, 400);
  }

  if (cleanMessage.length < 15 || cleanMessage.length > 4000) {
    return json({ ok: false, error: "Message is invalid." }, 400);
  }

  if (typeof startedAt !== "number" || Date.now() - startedAt < 3500) {
    return json({ ok: false, error: "Submission too fast." }, 400);
  }

  if (!env.RESEND_API_KEY) {
    return json({ ok: false, error: "Email service is not configured on server." }, 500);
  }

  const to = env.CONTACT_TO || "tidjean@proton.me";
  const from = env.CONTACT_FROM || "TiDeV Contact <onboarding@resend.dev>";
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

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${env.RESEND_API_KEY}`,
      "content-type": "application/json"
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: cleanEmail,
      subject,
      text,
      html
    })
  });

  if (!resendResponse.ok) {
    const details = await resendResponse.text().catch(() => "");
    console.error("contact send error", resendResponse.status, details);
    return json({ ok: false, error: "Could not send message." }, 500);
  }

  return json({ ok: true });
};
