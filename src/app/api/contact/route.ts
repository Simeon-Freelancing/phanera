import { Resend } from "resend";

const enquiryTypes = ["Investor", "Partner", "Press", "Founder", "Other"] as const;

function stringValue(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

const fallbackError =
  "Your message could not be sent right now. Please try again or email enquiries@phaneracapital.com.";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Please submit valid form details." }, { status: 400 });
  }

  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    return Response.json({ error: "Please submit valid form details." }, { status: 400 });
  }

  const raw = payload as Record<string, unknown>;

  // Honeypot: real visitors never see or fill this field.
  if (stringValue(raw.website)) {
    return Response.json({ success: true });
  }

  const submission = {
    name: stringValue(raw.name),
    email: stringValue(raw.email),
    phone: stringValue(raw.phone),
    enquiryType: stringValue(raw.enquiryType),
    message: stringValue(raw.message),
  };

  if (!submission.name || !submission.email || !submission.enquiryType || !submission.message) {
    return Response.json(
      { error: "Please complete all required fields." },
      { status: 400 },
    );
  }

  if (
    submission.name.length > 160 ||
    submission.email.length > 320 ||
    submission.phone.length > 40 ||
    submission.message.length > 5000
  ) {
    return Response.json(
      { error: "One or more fields are longer than allowed. Please shorten your message." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(submission.email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  if (submission.phone && !/^\+?[\d\s().-]{6,}$/.test(submission.phone)) {
    return Response.json({ error: "Please enter a valid phone number." }, { status: 400 });
  }

  if (!(enquiryTypes as readonly string[]).includes(submission.enquiryType)) {
    return Response.json({ error: "Please choose who you are." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const recipient = process.env.CONTACT_RECIPIENT_EMAIL || "enquiries@phaneracapital.com";

  if (!apiKey || !from) {
    console.error("Contact email is not configured: set RESEND_API_KEY and RESEND_FROM_EMAIL.");
    return Response.json(
      { error: "The contact form is not configured yet. Please email enquiries@phaneracapital.com." },
      { status: 503 },
    );
  }

  try {
    const result = await new Resend(apiKey).emails.send({
      from,
      to: recipient,
      replyTo: submission.email,
      subject: `Contact (${submission.enquiryType}): ${submission.name}`,
      text: [
        `Name: ${submission.name}`,
        `Email: ${submission.email}`,
        `Phone: ${submission.phone || "-"}`,
        `I am a: ${submission.enquiryType}`,
        "",
        "Message:",
        submission.message,
      ].join("\n"),
    });

    if (result.error) {
      console.error("Resend could not deliver a contact email:", result.error);
      return Response.json({ error: fallbackError }, { status: 502 });
    }
  } catch (error) {
    console.error("Resend request failed while sending a contact email:", error);
    return Response.json({ error: fallbackError }, { status: 502 });
  }

  return Response.json({ success: true });
}
