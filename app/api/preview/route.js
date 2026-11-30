import { timingSafeEqual } from "crypto";
import { draftMode } from "next/headers";
import { NextResponse } from "next/server";

export async function GET(request) {
  const url = new URL(request.url);
  const secret = url.searchParams.get("secret") || "";
  const expected = process.env.STORYBLOK_PREVIEW_SECRET || "";
  const providedBuffer = Buffer.from(secret);
  const expectedBuffer = Buffer.from(expected);

  if (!expected || providedBuffer.length !== expectedBuffer.length || !timingSafeEqual(providedBuffer, expectedBuffer)) {
    return new Response("Unauthorized", { status: 401, headers: { "Cache-Control": "no-store" } });
  }

  if (!process.env.STORYBLOK_PREVIEW_TOKEN) {
    console.error("STORYBLOK_PREVIEW_TOKEN is required for Storyblok preview");
    return new Response("Preview is not configured", { status: 503, headers: { "Cache-Control": "no-store" } });
  }

  const path = url.searchParams.get("path") || "/";
  if (!/^\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]*$/.test(path)) {
    return new Response("Invalid preview path", { status: 400, headers: { "Cache-Control": "no-store" } });
  }

  draftMode().enable();
  const response = NextResponse.redirect(new URL(path, request.url));
  response.headers.set("Cache-Control", "no-store");
  return response;
}
