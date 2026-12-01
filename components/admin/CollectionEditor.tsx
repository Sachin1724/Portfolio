"use client";

import { useState } from "react";
import type { Collection, Field } from "@/lib/admin-schemas";

const input =
    "w-full rounded-lg border border-paper/20 bg-paper/[0.05] px-3 py-2 font-body text-[14px] text-paper outline-none focus:border-lime";

function FieldInput({ f, value, onChange }: { f: Field; value: any; onChange: (v: any) => void }) {
    if (f.t === "area") return <textarea rows={3} className={input} value={value ?? ""} onChange={(e) => onChange(e.target.value)} />;
    if (f.t === "select")
        return (
            <select className={input} value={value ?? ""} onChange={(e) => onChange(e.target.value)}>
                <option value="">(none)</option>
                {f.options?.map((o) => (
                    <option key={o} value={o}>
                        {o}
                    </option>
                ))}
            </select>
        );
    if (f.t === "lines" || f.t === "names") {
        const lines: string[] = f.t === "names" ? (value ?? []).map((x: any) => x.name) : (value ?? []);
        return (
            <textarea
                rows={Math.min(8, Math.max(3, lines.length + 1))}
                className={input}
                value={lines.join("\n")}
                onChange={(e) => {
                    const next = e.target.value.split("\n");
                    onChange(f.t === "names" ? next.map((name) => ({ name })) : next);
                }}
                // blank lines are dropped on blur so typing a new line works
                onBlur={(e) => {
                    const next = e.target.value.split("\n").map((l) => l.trim()).filter(Boolean);
                    onChange(f.t === "names" ? next.map((name) => ({ name })) : next);
                }}
            />
        );
    }
    return <input type={f.t === "url" ? "url" : "text"} className={input} value={value ?? ""} onChange={(e) => onChange(e.target.value)} />;
}

interface Props {
    def: Collection;
    items: any[];
    onChange: (items: any[]) => void;
}

/** Generic list editor: pick an item on the left, edit its fields on the right. Driven entirely by lib/admin-schemas.ts. */
export default function CollectionEditor({ def, items, onChange }: Props) {
    const [sel, setSel] = useState(0);
    const i = Math.min(sel, items.length - 1);
    const item = items[i];

    const patch = (k: string, v: any) => onChange(items.map((it, n) => (n === i ? { ...it, [k]: v } : it)));
    const move = (d: number) => {
        const j = i + d;
        if (j < 0 || j >= items.length) return;
        const next = [...items];
        [next[i], next[j]] = [next[j], next[i]];
        onChange(next);
        setSel(j);
    };
    const btn = "rounded-lg border border-paper/25 px-3 py-1.5 font-mono text-[12px] uppercase text-paper hover:bg-paper/10";

    return (
        <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
            <div>
                <ul className="m-0 flex list-none flex-col gap-1 p-0">
                    {items.map((it, n) => (
                        <li key={n}>
                            <button
                                type="button"
                                onClick={() => setSel(n)}
                                className={`w-full truncate rounded-lg px-3 py-2 text-left font-body text-[14px] ${
                                    n === i ? "bg-lime text-[#111111]" : "text-paper hover:bg-paper/10"
                                }`}
                            >
                                {def.title(it)}
                            </button>
                        </li>
                    ))}
                </ul>
                <button
                    type="button"
                    className={`${btn} mt-3 w-full`}
                    onClick={() => {
                        onChange([...items, def.blank()]);
                        setSel(items.length);
                    }}
                >
                    + Add new
                </button>
            </div>

            {item ? (
                <div className="min-w-0">
                    <div className="mb-4 flex flex-wrap gap-2">
                        <button type="button" className={btn} onClick={() => move(-1)}>
                            Up
                        </button>
                        <button type="button" className={btn} onClick={() => move(1)}>
                            Down
                        </button>
                        <button
                            type="button"
                            className={btn}
                            onClick={() => {
                                onChange([...items.slice(0, i + 1), JSON.parse(JSON.stringify(item)), ...items.slice(i + 1)]);
                                setSel(i + 1);
                            }}
                        >
                            Duplicate
                        </button>
                        <button
                            type="button"
                            className={`${btn} !border-rec text-rec`}
                            onClick={() => {
                                if (!confirm(`Delete "${def.title(item)}"?`)) return;
                                onChange(items.filter((_, n) => n !== i));
                                setSel(Math.max(0, i - 1));
                            }}
                        >
                            Delete
                        </button>
                    </div>
                    <div className="grid gap-4">
                        {def.fields.map((f) => (
                            <label key={f.k} className="block">
                                <span className="mb-1 block font-mono text-[12px] uppercase tracking-[0.06em] text-paper/70">{f.label}</span>
                                <FieldInput f={f} value={item[f.k]} onChange={(v) => patch(f.k, v)} />
                                {f.hint ? <span className="mt-1 block text-[12px] text-paper/50">{f.hint}</span> : null}
                            </label>
                        ))}
                    </div>
                </div>
            ) : (
                <p className="m-0 text-paper/60">Nothing here yet. Use "Add new".</p>
            )}
        </div>
    );
}
