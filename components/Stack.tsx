"use client";

import Asterisk from "./Asterisk";
import Image from "next/image";
import { useRef, useState } from "react";
import { useContent } from "./ContentProvider";

type TabId = "web" | "mobile" | "media" | "kit";

const TABS: Array<{ id: TabId; label: string }> = [
    { id: "web", label: "Web & Backend" },
    { id: "mobile", label: "Mobile & Windows" },
    { id: "media", label: "Media & Design" },
    { id: "kit", label: "Hardware Kit" },
];

/** Tabbed stack and gear panel (id "stack"), rendered inside the Experience section. */
export default function Stack() {
    const { skills, equipment, reels, packages } = useContent();
    const [tab, setTab] = useState<TabId>("web");
    const [broken, setBroken] = useState<Record<string, boolean>>({});
    const refs = useRef<Record<string, HTMLButtonElement | null>>({});

    const windowsReel = reels.find((r) => /windows/i.test(r.title));
    const android = packages.find((p) => p.id === "android");

    const onKey = (e: React.KeyboardEvent, i: number) => {
        const n = TABS.length;
        const next = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
        if (next < 0) return;
        e.preventDefault();
        setTab(TABS[next].id);
        refs.current[TABS[next].id]?.focus();
    };

    const groups = (list: typeof skills) =>
        list.length === 0 ? (
            <p className="m-0 font-sans text-[15px] text-muted">Nothing listed here yet.</p>
        ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {list.map((cat) => (
                    <div key={cat.title} className="min-w-0 rounded-[20px] border border-hair bg-surface p-5">
                        <h4 className="m-0 font-mono text-[12px] uppercase tracking-[0.08em] text-muted">{cat.title}</h4>
                        <ul className="m-0 mt-4 flex list-none flex-wrap gap-2 p-0">
                            {cat.skills.map((s) => (
                                <li key={s.name} className="rounded-full border border-hair px-3.5 py-1.5 font-sans text-[14px] font-medium text-fg">
                                    {s.name}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        );

    return (
        <div id="stack" className="mt-20 border-t border-hair pt-12 sm:mt-24 lg:mt-28">
            <div className="flex flex-wrap items-end justify-between gap-6">
                <h3 className="m-0 font-display text-h2 font-bold text-fg">Stack &amp; gear</h3>
                <div role="tablist" aria-label="Stack and gear" className="flex flex-wrap gap-2">
                    {TABS.map((t, i) => {
                        const active = tab === t.id;
                        return (
                            <button
                                key={t.id}
                                ref={(el) => {
                                    refs.current[t.id] = el;
                                }}
                                type="button"
                                role="tab"
                                id={`stack-tab-${t.id}`}
                                aria-selected={active}
                                aria-controls={`stack-panel-${t.id}`}
                                tabIndex={active ? 0 : -1}
                                onClick={() => setTab(t.id)}
                                onKeyDown={(e) => onKey(e, i)}
                                className={`inline-flex min-h-[44px] items-center rounded-full border px-5 font-sans text-[14px] font-semibold transition-colors duration-200 ${
                                    active ? "border-fg bg-fg text-bg" : "border-hair text-muted fine:hover:border-rule fine:hover:text-fg"
                                }`}
                            >
                                {t.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="mt-8">
                <div role="tabpanel" id="stack-panel-web" aria-labelledby="stack-tab-web" hidden={tab !== "web"} className="tab-panel-fade">
                    {groups(skills.slice(0, 2))}
                </div>

                <div role="tabpanel" id="stack-panel-mobile" aria-labelledby="stack-tab-mobile" hidden={tab !== "mobile"} className="tab-panel-fade">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div data-ground="paper" className="min-w-0 rounded-[20px] bg-sage p-6 text-ink">
                            <h4 className="m-0 font-mono text-[12px] uppercase tracking-[0.08em]">Windows</h4>
                            {windowsReel ? (
                                <>
                                    <p className="mb-0 mt-4 font-display text-[1.25rem] font-semibold leading-tight">{windowsReel.title}</p>
                                    <a
                                        href={`https://www.instagram.com/reel/${windowsReel.code}/`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-5 font-sans text-[14px] font-semibold text-snow no-underline active:scale-[0.98]"
                                    >
                                        Watch the demo reel <Asterisk />
                                    </a>
                                </>
                            ) : (
                                <p className="mb-0 mt-4 font-sans text-[15px]">Custom Windows desktop apps are scoped per brief.</p>
                            )}
                        </div>
                        <div className="min-w-0 rounded-[20px] border border-hair bg-surface p-6">
                            <h4 className="m-0 font-mono text-[12px] uppercase tracking-[0.08em] text-muted">Android</h4>
                            <p className="mb-0 mt-4 font-sans text-[15px] leading-[1.6] text-fg">
                                Android apps are scoped per brief{android?.startingPrice ? `, starting at ${android.startingPrice}` : ""}.
                            </p>
                            <a
                                href="#packages"
                                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-rule px-5 font-sans text-[14px] font-semibold text-fg no-underline transition-colors duration-200 active:scale-[0.98] fine:hover:bg-surface-2"
                            >
                                See the packages <span aria-hidden="true">↑</span>
                            </a>
                        </div>
                    </div>
                </div>

                <div role="tabpanel" id="stack-panel-media" aria-labelledby="stack-tab-media" hidden={tab !== "media"} className="tab-panel-fade">
                    {groups(skills.slice(2))}
                </div>

                <div role="tabpanel" id="stack-panel-kit" aria-labelledby="stack-tab-kit" hidden={tab !== "kit"} className="tab-panel-fade">
                    {equipment.length === 0 ? (
                        <p className="m-0 font-sans text-[15px] text-muted">No gear listed yet.</p>
                    ) : (
                        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
                            {equipment.map((item) => {
                                const key = `${item.type}-${item.model}`;
                                const src = item.image?.trim() || "";
                                const fallback = !src || broken[key];
                                return (
                                    <li key={key} className="tile tile-hover zoom-hover flex min-w-0 flex-col overflow-hidden rounded-[20px] border border-hair bg-surface">
                                        <div data-ground="ink" className="zoom-img relative aspect-[4/3] w-full overflow-hidden bg-ink">
                                            {fallback ? (
                                                <span className="flex h-full w-full items-center justify-center p-4 text-center font-display text-[1.125rem] font-semibold text-snow">
                                                    {item.model}
                                                </span>
                                            ) : (
                                                <Image
                                                    src={src}
                                                    alt={`${item.model}, ${item.type.toLowerCase()}`}
                                                    fill
                                                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                                                    unoptimized={!src.startsWith("/")}
                                                    onError={() => setBroken((b) => ({ ...b, [key]: true }))}
                                                    className="object-cover"
                                                />
                                            )}
                                        </div>
                                        <div className="flex flex-1 flex-col gap-1 p-5">
                                            <h4 className="m-0 font-display text-[1.25rem] font-semibold leading-tight text-fg">{item.model}</h4>
                                            <p className="m-0 font-sans text-[13px] text-muted">{item.type}</p>
                                            <p className="m-0 mt-2 font-sans text-[14px] leading-[1.55] text-muted">{item.usage}</p>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
}
