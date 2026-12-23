import { Resend } from "resend";

type PitchPayload = {
  founderName?: unknown;
  founderRole?: unknown;
  email?: unknown;
  company?: unknown;
  website?: unknown;
  markets?: unknown;
  sector?: unknown;
  stage?: unknown;
  overview?: unknown;
  tractionModel?: unknown;
  fundraise?: unknown;
  deckLink?: unknown;
};

function stringValue(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json(
      { error: "Please submit valid form details." },
      { status: 400 },
    );
  }

  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    return Response.json(
      { error: "Please submit valid form details." },
      { status: 400 },
    );
  }

  const rawPayload = payload as PitchPayload;
  const submission = {
    founderName: stringValue(rawPayload.founderName),
    founderRole: stringValue(rawPayload.founderRole),
    email: stringValue(rawPayload.email),
    company: stringValue(rawPayload.company),
    website: stringValue(rawPayload.website),
    markets: stringValue(rawPayload.markets),
    sector: stringValue(rawPayload.sector),
    stage: stringValue(rawPayload.stage),
    overview: stringValue(rawPayload.overview),
    tractionModel: stringValue(rawPayload.tractionModel),
    fundraise: stringValue(rawPayload.fundraise),
    deckLink: stringValue(rawPayload.deckLink),
  };

  if (
    ![
      submission.founderName,
      submission.founderRole,
      submission.email,
      submission.company,
      submission.markets,
      submission.sector,
      submission.stage,
      submission.overview,
      submission.tractionModel,
      submission.fundraise,
      submission.deckLink,
    ].every(Boolean)
  ) {
    return Response.json(
      { error: "Please complete all required pitch form fields." },
      { status: 400 },
    );
  }

  if (
    submission.founderName.length > 160 ||
    submission.founderRole.length > 120 ||
    submission.email.length > 320 ||
    submission.company.length > 160 ||
    submission.website.length > 2048 ||
    submission.markets.length > 1000 ||
    submission.sector.length > 120 ||
    submission.stage.length > 120 ||
    submission.overview.length > 5000 ||
    submission.tractionModel.length > 5000 ||
    submission.fundraise.length > 3000 ||
    submission.deckLink.length > 2048
  ) {
    return Response.json(
      {
        error:
          "One or more fields are longer than allowed. Please shorten your answers and try again.",
      },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(submission.email)) {
    return Response.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  for (const [label, value, required] of [
    ["company website", submission.website, false],
    ["pitch deck link", submission.deckLink, true],
  ] as const) {
    if (!value && !required) {
      continue;
    }

    let url: URL;
    try {
      url = new URL(value);
    } catch {
      return Response.json(
        {
          error: `Please enter a valid ${label} starting with https:// or http://.`,
        },
        { status: 400 },
      );
    }

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return Response.json(
        {
          error: `Please enter a valid ${label} starting with https:// or http://.`,
        },
        { status: 400 },
      );
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const recipient = process.env.PITCH_RECIPIENT_EMAIL || "enquiries@phaneracapital.com";

  if (!apiKey || !from) {
    console.error("Pitch email is not configured: set RESEND_API_KEY and RESEND_FROM_EMAIL.");
    return Response.json(
      { error: "The pitch form is not configured yet. Please email enquiries@phaneracapital.com." },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  let result;
  try {
    result = await resend.emails.send({
      from,
      to: recipient,
      replyTo: submission.email,
      subject: `Pitch: ${submission.company}`,
      text: [
        `Founder name: ${submission.founderName}`,
        `Founder role: ${submission.founderRole}`,
        `Email: ${submission.email}`,
        `Company: ${submission.company}`,
        `Website: ${submission.website || "-"}`,
        `Headquarters and operating markets: ${submission.markets}`,
        `Industry / subsector: ${submission.sector}`,
        `Stage: ${submission.stage}`,
        "",
        "What they are building and the problem it solves:",
        submission.overview,
        "",
        "Traction and business model:",
        submission.tractionModel,
        "",
        "Fundraise and use of funds:",
        submission.fundraise,
        "",
        `Pitch deck: ${submission.deckLink}`,
      ].join("\n"),
    });
  } catch (error) {
    console.error("Resend request failed while sending a pitch email:", error);
    return Response.json(
      { error: "Your pitch could not be sent right now. Please try again or email enquiries@phaneracapital.com." },
      { status: 502 },
    );
  }

  if (result.error) {
    console.error("Resend could not deliver a pitch email:", result.error);
    return Response.json(
      { error: "Your pitch could not be sent right now. Please try again or email enquiries@phaneracapital.com." },
      { status: 502 },
    );
  }

  return Response.json({ success: true });
}
