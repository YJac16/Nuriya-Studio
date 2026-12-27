import { NextResponse } from "next/server";
import { CASE_STUDY_ASSETS } from "@/lib/content/case-study-assets";

export async function GET(
  _request: Request,
  context: { params: Promise<{ name: string }> },
) {
  const { name } = await context.params;
  const b64 = CASE_STUDY_ASSETS[name];
  if (!b64) {
    return new NextResponse("Not found", { status: 404 });
  }
  const bytes = Buffer.from(b64, "base64");
  return new NextResponse(bytes, {
    status: 200,
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
