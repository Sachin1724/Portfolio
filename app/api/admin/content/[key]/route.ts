import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { DEFAULTS, type ContentKey } from "@/lib/content-defaults";
import { isContentKey, putContent, resetContent } from "@/lib/content";

export const dynamic = "force-dynamic";

const MAX_BYTES = 200_000;

type Ctx = { params: Promise<{ key: string }> };

// Light shape check: arrays stay arrays, projects stays { MEDIA_PROJECTS, DEV_PROJECTS }.
function validShape(key: ContentKey, value: unknown): boolean {
    if (key === "projects") {
        const v = value as { MEDIA_PROJECTS?: unknown; DEV_PROJECTS?: unknown };
        return !!v && Array.isArray(v.MEDIA_PROJECTS) && Array.isArray(v.DEV_PROJECTS);
    }
    return Array.isArray(value);
}

export async function PUT(req: Request, { params }: Ctx) {
    const { key } = await params;
    if (!isContentKey(key)) return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
    const text = await req.text();
    if (text.length > MAX_BYTES) return NextResponse.json({ error: "Payload too large" }, { status: 413 });
    let value: unknown;
    try {
        value = JSON.parse(text);
    } catch {
        return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }
    if (!validShape(key, value)) return NextResponse.json({ error: "Wrong shape for this collection" }, { status: 422 });
    await putContent(key, value as never);
    revalidateTag("content");
    revalidatePath("/");
    return NextResponse.json({ ok: true });
}

// Reset a collection to the built-in defaults.
export async function DELETE(_req: Request, { params }: Ctx) {
    const { key } = await params;
    if (!isContentKey(key)) return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
    await resetContent(key);
    revalidateTag("content");
    revalidatePath("/");
    return NextResponse.json({ ok: true, value: DEFAULTS[key] });
}
