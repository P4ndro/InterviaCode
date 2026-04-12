"use server";

import { createHmac } from "node:crypto";

import { currentUser } from "@clerk/nextjs/server";

/** GetStream user JWT (same shape as their server examples; no React SDK on the server). */
function signStreamUserToken(
  userId: string,
  apiKey: string,
  apiSecret: string,
  expiresInSeconds = 3600
): string {
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    iss: `@${apiKey}`,
    sub: userId,
    user_id: userId,
    iat: now,
    exp: now + expiresInSeconds,
  };

  const header = { alg: "HS256", typ: "JWT" };
  const enc = (obj: object) =>
    Buffer.from(JSON.stringify(obj))
      .toString("base64")
      .replace(/=/g, "")
      .replace(/\+/g, "-")
      .replace(/\//g, "_");

  const headerB64 = enc(header);
  const payloadB64 = enc(payload);
  const data = `${headerB64}.${payloadB64}`;
  const sig = createHmac("sha256", apiSecret)
    .update(data)
    .digest("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  return `${data}.${sig}`;
}

export async function getStreamToken(): Promise<string> {
  const user = await currentUser();

  if (!user) {
    throw new Error("User not found");
  }

  const apiKey = process.env.NEXT_PUBLIC_STREAM_API_KEY;
  const secret =
    process.env.STREAM_SECRET_KEY ?? process.env.STREAM_SECRET;

  if (!apiKey || !secret) {
    throw new Error(
      "Stream is not configured. Add to .env.local: NEXT_PUBLIC_STREAM_API_KEY and STREAM_SECRET_KEY (or STREAM_SECRET). Get them from the GetStream dashboard."
    );
  }

  return signStreamUserToken(user.id, apiKey, secret);
}
