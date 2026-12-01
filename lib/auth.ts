import { cfEnv } from "./cf";

export const SESSION_COOKIE = "admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days, seconds

const enc = new TextEncoder();

function secret(name: "ADMIN_PASSWORD" | "ADMIN_SESSION_SECRET"): string | undefined {
    return (cfEnv()?.[name] as string | undefined) ?? process.env[name];
}

export const adminPassword = () => secret("ADMIN_PASSWORD");

/** Constant-time string compare. */
export function safeEqual(a: string, b: string): boolean {
    let diff = a.length ^ b.length;
    const n = Math.max(a.length, b.length);
    for (let i = 0; i < n; i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
    return diff === 0;
}

async function sign(msg: string, key: string): Promise<string> {
    const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    const sig = new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode(msg)));
    return Array.from(sig, (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function makeSession(): Promise<string | null> {
    const key = secret("ADMIN_SESSION_SECRET");
    if (!key) return null;
    const exp = String(Date.now() + SESSION_MAX_AGE * 1000);
    return `${exp}.${await sign(exp, key)}`;
}

export async function verifySession(token: string | undefined): Promise<boolean> {
    const key = secret("ADMIN_SESSION_SECRET");
    if (!key || !token) return false;
    const [exp, sig] = token.split(".");
    if (!exp || !sig || Number(exp) < Date.now()) return false;
    return safeEqual(sig, await sign(exp, key));
}
