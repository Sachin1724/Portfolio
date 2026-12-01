export type Embed =
    | { kind: "youtube"; id: string }
    | { kind: "instagram"; code: string; media: "4/5" | "16/9" };

// Instagram's embed does not say how tall its media is; landscape reels are listed here.
const LANDSCAPE_INSTAGRAM = new Set(["DLqAI4YtgJd"]);

/** Turns a YouTube or Instagram post URL into something we can embed, or null for any other link. */
export function parseEmbed(url: string): Embed | null {
    try {
        const u = new URL(url);
        const host = u.hostname.replace(/^www\./, "");
        if (host === "youtu.be") {
            const id = u.pathname.slice(1);
            return id ? { kind: "youtube", id } : null;
        }
        if (host === "youtube.com" || host === "m.youtube.com") {
            const id = u.searchParams.get("v") ?? u.pathname.match(/^\/(?:embed|shorts)\/([\w-]+)/)?.[1];
            return id ? { kind: "youtube", id } : null;
        }
        if (host === "instagram.com") {
            const code = u.pathname.match(/^\/(?:p|reel|reels|tv)\/([\w-]+)/)?.[1];
            return code ? { kind: "instagram", code, media: LANDSCAPE_INSTAGRAM.has(code) ? "16/9" : "4/5" } : null;
        }
    } catch {
        /* not a URL */
    }
    return null;
}
