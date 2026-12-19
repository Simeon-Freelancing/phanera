import { Resend } from "resend";

type PitchPayload = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  website?: unknown;
  theme?: unknown;
  country?: unknown;
  stage?: unknown;
  description?: unknown;
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export async function POST(request: Request) {
  let payload: PitchPayload;

  try {
    payload = (await request.json()) as PitchPayload;
  } catch {
    return Response.json({ error: "Please submit valid form details." }, { status: 400 });
  }

  if (
    !isNonEmptyString(payload.name) ||
    !isNonEmptyString(payload.email) ||
    !isNonEmptyString(payload.company) ||
    !isNonEmptyString(payload.description)
  ) {
    return Response.json(
      { error: "Name, email, company and description are required." },
      { status: 400 },
    );
  }

  if (
    payload.name.trim().length > 160 ||
    payload.company.trim().length > 160 ||
    payload.description.trim().length > 10_000
  ) {
    return Response.json(
      { error: "Please keep names under 160 characters and descriptions under 10,000 characters." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email.trim())) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const recipient = process.env.PITCH_RECIPIENT_EMAIL || "enquiries@phanera.com";

  if (!apiKey || !from) {
    console.error("Pitch email is not configured: set RESEND_API_KEY and RESEND_FROM_EMAIL.");
    return Response.json(
      { error: "The pitch form is not configured yet. Please email enquiries@phanera.com." },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  let result;
  try {
    result = await resend.emails.send({
      from,
      to: recipient,
      replyTo: payload.email.trim(),
      subject: `Pitch: ${payload.company.trim()}`,
      text: [
        `Name: ${payload.name.trim()}`,
        `Email: ${payload.email.trim()}`,
        `Company: ${payload.company.trim()}`,
        `Website: ${isNonEmptyString(payload.website) ? payload.website.trim() : "-"}`,
        `Theme: ${isNonEmptyString(payload.theme) ? payload.theme.trim() : "-"}`,
        `Country: ${isNonEmptyString(payload.country) ? payload.country.trim() : "-"}`,
        `Stage: ${isNonEmptyString(payload.stage) ? payload.stage.trim() : "-"}`,
        "",
        "What they are building and why now:",
        payload.description.trim(),
      ].join("\n"),
    });
  } catch (error) {
    console.error("Resend request failed while sending a pitch email:", error);
    return Response.json(
      { error: "Your pitch could not be sent right now. Please try again or email enquiries@phanera.com." },
      { status: 502 },
    );
  }

  if (result.error) {
    console.error("Resend could not deliver a pitch email:", result.error);
    return Response.json(
      { error: "Your pitch could not be sent right now. Please try again or email enquiries@phanera.com." },
      { status: 502 },
    );
  }

  return Response.json({ success: true });
}
