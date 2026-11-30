import { draftMode } from "next/headers";
import { NextResponse } from "next/server";

export async function GET(request) {
  draftMode().disable();
  const response = NextResponse.redirect(new URL("/home", request.url));
  response.headers.set("Cache-Control", "no-store");
  return response;
}
