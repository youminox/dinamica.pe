import { NextResponse } from "next/server";

const GONE_HEADERS = {
  "Content-Type": "text/plain; charset=utf-8",
  "X-Robots-Tag": "noindex, nofollow",
  "Cache-Control": "public, max-age=86400, s-maxage=604800",
};

export function GET() {
  return new NextResponse(
    "410 Gone — Este contenido ha sido eliminado permanentemente.",
    {
      status: 410,
      headers: GONE_HEADERS,
    }
  );
}

export function HEAD() {
  return new NextResponse(null, {
    status: 410,
    headers: GONE_HEADERS,
  });
}
