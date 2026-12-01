import { cfEnv } from "./cf";
import { CONTENT_KEYS, DEFAULTS, type Content, type ContentKey } from "./content-defaults";

// One JSON blob holds every edited collection; a missing key falls back to DEFAULTS.
const BLOB_KEY = "content:v1";
type Stored = Partial<Content>;

interface KV {
    get(key: string, fresh?: boolean): Promise<string | null>;
    put(key: string, value: string): Promise<void>;
    delete(key: string): Promise<void>;
}

/** Upstash Redis over plain HTTP (works on Vercel and anywhere with fetch; no package needed). */
function upstash(): KV | null {
    const url = process.env.UPSTASH_REDIS_REST_URL;
    const token = process.env.UPSTASH_REDIS_REST_TOKEN;
    if (!url || !token) return null;
    // Page reads are cached (tag "content", 5 min); admin reads and writes always go to the store.
    const call = (path: string, body?: string, fresh = true) =>
        fetch(`${url}/${path}`, {
            method: body === undefined ? "GET" : "POST",
            body,
            headers: { Authorization: `Bearer ${token}` },
            ...(fresh ? { cache: "no-store" as const } : { next: { revalidate: 300, tags: ["content"] } }),
        }).then((r) => r.json());
    return {
        get: async (key, fresh = true) => ((await call(`get/${encodeURIComponent(key)}`, undefined, fresh)) as { result: string | null }).result,
        put: async (key, value) => {
            await call(`set/${encodeURIComponent(key)}`, value);
        },
        delete: async (key) => {
            await call(`del/${encodeURIComponent(key)}`);
        },
    };
}

/** Storage order: Cloudflare KV binding, then Upstash Redis, then (dev only) a local file. */
export function kv(): KV | null {
    return (cfEnv()?.CONTENT_KV as KV | undefined) ?? upstash();
}

/** Local dev only: keep edits in .data/content.json. Never used in production (no fs on Workers). */
async function devFile() {
    if (process.env.NODE_ENV === "production") return null;
    const fs = await import("node:fs/promises");
    const path = await import("node:path");
    return { fs, dir: path.join(process.cwd(), ".data"), file: path.join(process.cwd(), ".data", "content.json") };
}

async function readStored(fresh = true): Promise<Stored> {
    try {
        const store = kv();
        if (store) return JSON.parse((await store.get(BLOB_KEY, fresh)) ?? "{}");
        const f = await devFile();
        if (f) return JSON.parse(await f.fs.readFile(f.file, "utf8"));
    } catch {
        /* nothing stored yet */
    }
    return {};
}

async function writeStored(data: Stored): Promise<void> {
    const text = JSON.stringify(data);
    const store = kv();
    if (store) return store.put(BLOB_KEY, text);
    const f = await devFile();
    if (!f) throw new Error("No storage: set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN (or bind CONTENT_KV)");
    await f.fs.mkdir(f.dir, { recursive: true });
    await f.fs.writeFile(f.file, text, "utf8");
}

/** `fresh` skips the cache (admin); the public page reads the cached copy. */
export async function getAllContent(fresh = false): Promise<Content> {
    return { ...DEFAULTS, ...(await readStored(fresh)) };
}

export async function putContent<K extends ContentKey>(key: K, value: Content[K]): Promise<void> {
    await writeStored({ ...(await readStored()), [key]: value });
}

export async function resetContent(key: ContentKey): Promise<void> {
    const stored = await readStored();
    delete stored[key];
    await writeStored(stored);
}

export function isContentKey(k: string): k is ContentKey {
    return (CONTENT_KEYS as readonly string[]).includes(k);
}
