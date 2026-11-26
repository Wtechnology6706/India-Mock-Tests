import { NextRequest, NextResponse } from "next/server";
import { registerUser } from "../../../../lib/auth-store";
import { validateRegistrationSecurity } from "../../../../lib/anti-bot";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const email = String(body.email ?? "");
    const password = String(body.password ?? "");
    const displayName = String(body.displayName ?? "");
    const honeypot = body.website || body.honeypot || body.hp_website;
    const clientTimestamp = Number(body.clientTimestamp || body.loadedAt || 0);

    // Extract client IP address for rate limiting
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "127.0.0.1";

    // Run Anti-Bot, Anti-TempMail & Anti-Gibberish Security Validation
    const securityCheck = validateRegistrationSecurity({
      email,
      displayName,
      password,
      honeypot: honeypot ? String(honeypot) : undefined,
      clientTimestamp: clientTimestamp > 0 ? clientTimestamp : undefined,
      ip,
    });

    if (!securityCheck.isValid) {
      return NextResponse.json({ error: securityCheck.error }, { status: 400 });
    }

    const result = await registerUser(email, password, displayName);
    if ("error" in result) {
      return NextResponse.json(result, { status: 400 });
    }

    const response = NextResponse.json({ user: result.user }, { status: 201 });
    response.cookies.set("northstar_session", result.token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
    return response;
  } catch (error) {
    return NextResponse.json({ error: "Failed to process registration request." }, { status: 500 });
  }
}
