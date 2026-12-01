import { NextResponse } from "next/server";
import { adminPassword, makeSession, safeEqual, SESSION_COOKIE, SESSION_MAX_AGE } from "@/lib/auth";

// ponytail: in-memory limiter, per instance. Add a KV counter if brute force becomes a real concern.
const tries = new Map<string, { n: number; reset: number }>();
const WINDOW = 10 * 60 * 1000;
const MAX = 5;

export async function POST(req: Request) {
    const ip = req.headers.get("cf-connecting-ip") ?? req.headers.get("x-forwarded-for") ?? "local";
    const now = Date.now();
    const t = tries.get(ip);
    if (t && t.reset > now && t.n >= MAX) {
        return NextResponse.json({ error: "Too many attempts. Try again later." }, { status: 429 });
    }

    const password = adminPassword();
    const session = await makeSession();
    if (!password || !session) {
        return NextResponse.json({ error: "Server is missing ADMIN_PASSWORD or ADMIN_SESSION_SECRET." }, { status: 500 });
    }

    const body = (await req.json().catch(() => ({}))) as { password?: string };
    if (!safeEqual(String(body.password ?? ""), password)) {
        tries.set(ip, { n: (t && t.reset > now ? t.n : 0) + 1, reset: t && t.reset > now ? t.reset : now + WINDOW });
        return NextResponse.json({ error: "Incorrect password" }, { status: 401 });
    }

    tries.delete(ip);
    const res = NextResponse.json({ ok: true });
    res.cookies.set(SESSION_COOKIE, session, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: SESSION_MAX_AGE,
    });
    return res;
}
