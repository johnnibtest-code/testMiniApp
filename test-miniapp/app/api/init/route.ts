import { NextRequest, NextResponse } from "next/server";

const VALIDATE_TOKEN_URL = process.env.VALIDATE_TOKEN_URL!;

export async function GET(request: NextRequest) {
  // Step 1 — Read Authorization Header
  const authHeader = request.headers.get("Authorization");

  if (!authHeader)
    return NextResponse.json(
      { status: "error", message: "Authorization header missing." },
      { status: 401 }
    );

  if (!authHeader.startsWith("Bearer "))
    return NextResponse.json(
      { status: "error", message: "Authorization header malformed." },
      { status: 400 }
    );

  const token = authHeader.substring(7);

  // Step 2 — Validate token with NIB payment server
  const externalResponse = await fetch(VALIDATE_TOKEN_URL, {
    method: "GET",
    headers: {
      Authorization: authHeader,
      Accept: "application/json",
    },
    cache: "no-store",
  });

  const raw = await externalResponse.text();
  const data = JSON.parse(raw);

  const phoneNumber = data.phone;

  return NextResponse.json({
    message: "Token verified successfully",
    phoneNumber,
    token,
  });
}
