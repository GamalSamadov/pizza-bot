import { NextRequest } from "next/server";

// Bu route har doim runtime'da ishlaydi (build paytida emas)
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// Backend (bot) manzili — runtime'da o'qiladi.
// Lokalda: localhost:4000. Dokploy'da: BACKEND_URL env orqali beriladi.
const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:4000";

// /api/* so'rovlarini backendga uzatadi (proksi)
async function proxy(req: NextRequest, path: string[]) {
  const search = req.nextUrl.search; // ?telegramId=... kabi
  const target = `${BACKEND_URL}/api/${path.join("/")}${search}`;

  const init: RequestInit = {
    method: req.method,
    headers: {
      "content-type": req.headers.get("content-type") || "application/json",
    },
  };

  if (req.method !== "GET" && req.method !== "HEAD") {
    init.body = await req.text();
  }

  const res = await fetch(target, init);
  const body = await res.text();

  return new Response(body, {
    status: res.status,
    headers: {
      "content-type": res.headers.get("content-type") || "application/json",
    },
  });
}

export async function GET(
  req: NextRequest,
  { params }: { params: { path: string[] } }
) {
  return proxy(req, params.path);
}

export async function POST(
  req: NextRequest,
  { params }: { params: { path: string[] } }
) {
  return proxy(req, params.path);
}
