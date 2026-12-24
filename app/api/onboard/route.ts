import { NextResponse } from "next/server";
import { cfEnv } from "@/lib/cf";
import { CONTACT_EMAIL } from "@/lib/booking";

const TIERS = ["Starter", "Growth", "Proprietary Custom"];
const ADDONS = ["Admin CMS", "Launch Promo Reels", "Monthly Care"];
const TIMELINES = ["1 to 2 weeks", "2 to 4 weeks", "Flexible"];

// ponytail: in-memory limiter, per instance. Add a KV counter if abuse becomes real.
const hits = new Map<string, { n: number; reset: number }>();
const WINDOW = 10 * 60 * 1000;
const MAX = 5;

const esc = (s: string) =>
    s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

const env = (k: string): string | undefined => process.env[k] || (cfEnv()?.[k] as string | undefined);
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max + 1) : "");

export async function POST(req: Request) {
    const ip = req.headers.get("cf-connecting-ip") ?? req.headers.get("x-forwarded-for") ?? "local";
    const now = Date.now();
    const t = hits.get(ip);
    if (t && t.reset > now && t.n >= MAX) {
        return NextResponse.json({ error: "Too many requests. Try again in a few minutes." }, { status: 429 });
    }

    const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid request." }, { status: 400 });

    // Honeypot: bots fill it, people never see it. Pretend success, store nothing.
    if (str(body.website, 50)) return NextResponse.json({ ok: true });

    const pkg = str(body.package, 30);
    const pkgName = str(body.packageName, 80);
    const tier = str(body.tier, 30);
    const name = str(body.name, 100);
    const email = str(body.email, 200);
    const phone = str(body.phone, 30);
    const timeline = str(body.timeline, 30);
    const sector = str(body.sector, 40);
    const callTime = str(body.callTime, 20);
    const requirements = str(body.requirements, 2000);
    const addons = Array.isArray(body.addons) ? body.addons.map((a) => str(a, 30)) : [];

    const errors: Record<string, string> = {};
    if (pkg && !/^[a-z0-9-]{1,30}$/.test(pkg)) errors.package = "Pick a package.";
    if (tier && !TIERS.includes(tier)) errors.tier = "Pick a tier.";
    if (addons.some((a) => !ADDONS.includes(a))) errors.addons = "Unknown add-on.";
    if (name.length < 2 || name.length > 100) errors.name = "Enter your name (2 to 100 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 200) errors.email = "Enter a valid email address.";
    if (phone && !/^\+?[0-9 ()-]{7,20}$/.test(phone)) errors.phone = "Enter a valid phone number or leave it empty.";
    if (timeline && !TIMELINES.includes(timeline)) errors.timeline = "Pick a timeline.";
    if (callTime && !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(callTime)) errors.callTime = "Pick a valid call time.";
    if (requirements.length < 10 || requirements.length > 2000) errors.requirements = "Describe the project in 10 to 2000 characters.";
    if (Object.keys(errors).length) return NextResponse.json({ error: "Check the highlighted fields.", errors }, { status: 400 });

    const resendKey = env("RESEND_API_KEY");
    if (!resendKey) {
        return NextResponse.json({ error: "Email service is not configured. Send the brief by email instead." }, { status: 503 });
    }

    hits.set(ip, { n: (t && t.reset > now ? t.n : 0) + 1, reset: t && t.reset > now ? t.reset : now + WINDOW });

    const rows: [string, string][] = [
        ["Package", pkgName ? `${pkgName} (${pkg})` : pkg],
        ["Tier", tier],
        ["Add-ons", addons.join(", ") || "None"],
        ["Name", name],
        ["Email", email],
        ["Phone", phone || "Not given"],
        ["Sector", sector || "Not given"],
        ["Timeline", timeline || "Not given"],
        ["Preferred call time", callTime ? `${callTime.replace("T", " ")} IST` : "Any"],
        ["Requirements", requirements],
    ];
    const html = `<table cellpadding="6" style="font-family:sans-serif;font-size:14px">${rows
        .map(([k, v]) => `<tr><td style="vertical-align:top"><b>${esc(k)}</b></td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
        .join("")}</table>`;

    const mail = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
            from: env("ONBOARD_FROM_EMAIL") || "Portfolio <onboarding@resend.dev>",
            to: [CONTACT_EMAIL],
            reply_to: email,
            subject: `${callTime ? "Call booking" : "New brief"}: ${pkg || "open"}${tier ? ` (${tier})` : ""} from ${name.replace(/[\r\n]+/g, " ")}`,
            html,
        }),
    }).catch(() => null);
    if (!mail || !mail.ok) {
        return NextResponse.json({ error: "Could not send the brief. Send the brief by email instead." }, { status: 502 });
    }

    // Lead log is best effort: the email already went out, so a storage failure must not fail the request.
    const url = env("UPSTASH_REDIS_REST_URL");
    const token = env("UPSTASH_REDIS_REST_TOKEN");
    if (url && token) {
        const lead = JSON.stringify({ at: new Date().toISOString(), package: pkg, sector, tier, addons, name, email, phone, timeline, callTime, requirements });
        await fetch(`${url}/lpush/${encodeURIComponent("leads:v1")}`, {
            method: "POST",
            body: lead,
            headers: { Authorization: `Bearer ${token}` },
            cache: "no-store",
        }).catch(() => null);
    }

    return NextResponse.json({ ok: true });
}
