"use client";

import { useEffect, useRef, useState } from "react";
import CollectionEditor from "@/components/admin/CollectionEditor";
import { COLLECTIONS } from "@/lib/admin-schemas";
import type { Content, ContentKey } from "@/lib/content-defaults";

export default function AdminPage() {
    const [content, setContent] = useState<Content | null>(null);
    const [active, setActive] = useState(COLLECTIONS[0].id);
    const [dirty, setDirty] = useState<Set<ContentKey>>(new Set());
    const [msg, setMsg] = useState<{ text: string; bad?: boolean } | null>(null);
    const fileRef = useRef<HTMLInputElement>(null);

    const def = COLLECTIONS.find((c) => c.id === active)!;

    useEffect(() => {
        fetch("/api/admin/content", { cache: "no-store" })
            .then((r) => r.json())
            .then(setContent)
            .catch(() => setMsg({ text: "Could not load content", bad: true }));
    }, []);

    const flash = (text: string, bad = false) => {
        setMsg({ text, bad });
        setTimeout(() => setMsg(null), 4000);
    };

    const change = (items: unknown[]) => {
        if (!content) return;
        setContent({ ...content, [def.key]: def.set(content, items) });
        setDirty(new Set(dirty).add(def.key));
    };

    const save = async () => {
        if (!content) return;
        const res = await fetch(`/api/admin/content/${def.key}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(content[def.key]),
        });
        if (res.ok) {
            const next = new Set(dirty);
            next.delete(def.key);
            setDirty(next);
            flash("Saved. Reload the site to see it.");
        } else flash(((await res.json().catch(() => ({}))) as { error?: string }).error ?? "Save failed", true);
    };

    const reset = async () => {
        if (!content || !confirm("Reset this whole section to the built-in version? Your edits to it are lost.")) return;
        const res = await fetch(`/api/admin/content/${def.key}`, { method: "DELETE" });
        if (!res.ok) return flash("Reset failed", true);
        const { value } = await res.json();
        setContent({ ...content, [def.key]: value });
        const next = new Set(dirty);
        next.delete(def.key);
        setDirty(next);
        flash("Reset to built-in content.");
    };

    const exportJson = () => {
        if (!content) return;
        const blob = new Blob([JSON.stringify(content[def.key], null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `${def.key}.json`;
        a.click();
    };

    const importJson = async (file: File) => {
        if (!content) return;
        try {
            const value = JSON.parse(await file.text());
            setContent({ ...content, [def.key]: value });
            setDirty(new Set(dirty).add(def.key));
            flash("Imported. Check it, then Save.");
        } catch {
            flash("That file is not valid JSON", true);
        }
    };

    const logout = async () => {
        await fetch("/api/admin/logout", { method: "POST" });
        window.location.href = "/admin/login";
    };

    const btn = "rounded-[2px] border border-hair px-3 py-1.5 font-mono text-[12px] uppercase text-fg hover:border-rule hover:bg-surface-2";

    return (
        <main className="mx-auto max-w-[1280px] px-5 py-8">
            <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4">
                <h1 className="m-0 font-display text-4xl uppercase">Site editor</h1>
                <div className="flex flex-wrap gap-2">
                    <a href="/" target="_blank" rel="noopener noreferrer" className={`${btn} no-underline`}>
                        View site
                    </a>
                    <button type="button" className={btn} onClick={logout}>
                        Sign out
                    </button>
                </div>
            </header>

            <div className="grid gap-8 lg:grid-cols-[230px_minmax(0,1fr)]">
                <nav aria-label="Sections">
                    <ul className="m-0 flex list-none flex-col gap-1 p-0">
                        {COLLECTIONS.map((c) => (
                            <li key={c.id}>
                                <button
                                    type="button"
                                    onClick={() => setActive(c.id)}
                                    className={`flex w-full items-center justify-between rounded-[2px] px-3 py-2 text-left text-[14px] ${
                                        c.id === active ? "bg-fg text-bg" : "text-fg hover:bg-surface-2"
                                    }`}
                                >
                                    {c.label}
                                    {dirty.has(c.key) ? <span aria-label="unsaved" className="ml-2 h-2 w-2 bg-accent" /> : null}
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>

                <section className="min-w-0">
                    <div className="mb-6 flex flex-wrap items-center gap-2">
                        <h2 className="m-0 mr-auto font-display text-2xl uppercase">{def.label}</h2>
                        <button type="button" className={btn} onClick={exportJson}>
                            Export
                        </button>
                        <button type="button" className={btn} onClick={() => fileRef.current?.click()}>
                            Import
                        </button>
                        <input
                            ref={fileRef}
                            type="file"
                            accept="application/json"
                            hidden
                            onChange={(e) => e.target.files?.[0] && importJson(e.target.files[0])}
                        />
                        <button type="button" className={btn} onClick={reset}>
                            Reset
                        </button>
                        <button
                            type="button"
                            onClick={save}
                            disabled={!dirty.has(def.key)}
                            className="rounded-[2px] border border-rule bg-accent px-4 py-1.5 font-mono text-[12px] uppercase text-[#111111] disabled:opacity-40"
                        >
                            Save
                        </button>
                    </div>
                    {msg ? (
                        <p role="status" className={`mb-4 mt-0 text-[14px] ${msg.bad ? "font-medium text-fg underline decoration-accent" : "text-muted"}`}>
                            {msg.text}
                        </p>
                    ) : null}
                    {content ? (
                        <CollectionEditor key={def.id} def={def} items={def.get(content)} onChange={change} />
                    ) : (
                        <div className="h-64 border border-hair bg-surface-2" />
                    )}
                </section>
            </div>
        </main>
    );
}
