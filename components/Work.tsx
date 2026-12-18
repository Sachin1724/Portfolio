"use client";

import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { parseEmbed } from "@/lib/embed";
import { prefersReducedMotion, registerSwissMotion, revealOnScroll } from "@/lib/motion";
import type { Project } from "@/types";
import { useContent } from "./ContentProvider";
import SectionTitle from "./SectionTitle";
import CountUp from "./CountUp";
import VideoDialog from "./VideoDialog";

registerSwissMotion();

type Tab = "dev" | "media";

const TABS: Array<{ id: Tab; label: string }> = [
    { id: "dev", label: "Web & Systems" },
    { id: "media", label: "Video & Media Archive" },
];

/** The Skyro client logo stands in for a screenshot (no site capture exists). */
const LOGO_IMAGES: Record<string, string> = { skyro: "/assets/images/clients/skyro-logo.png" };

const FOCUSABLE = "a[href], button:not([disabled])";

const imageOf = (p: Project) => p.image?.trim() || p.thumbnail?.trim() || LOGO_IMAGES[p.id] || "";

function linksOf(p: Project): Array<{ url: string; label: string }> {
    const out: Array<{ url: string; label: string }> = [];
    if (p.live_url) out.push({ url: p.live_url, label: "Open live site" });
    if (p.github_url) out.push({ url: p.github_url, label: "View source on GitHub" });
    if (p.link) out.push({ url: p.link, label: "Open link" });
    return out;
}

const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

/** Section 01: header band, asymmetric proof bento, filterable Noir strip, detail drawer. */
export default function Work() {
    const { projects, clients } = useContent();
    const lenis = useLenis();
    const dev = projects.DEV_PROJECTS;
    const media = projects.MEDIA_PROJECTS;
    const root = useRef<HTMLElement>(null);
    const strip = useRef<HTMLUListElement>(null);
    const drawerRef = useRef<HTMLDivElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const openerRef = useRef<HTMLElement | null>(null);
    const tabRefs = useRef<Record<Tab, HTMLButtonElement | null>>({ dev: null, media: null });

    const [tab, setTab] = useState<Tab>("dev");
    const [sel, setSel] = useState<Project | null>(null);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [video, setVideo] = useState<{ url: string; title: string } | null>(null);
    const [broken, setBroken] = useState<Record<string, boolean>>({});
    const [edge, setEdge] = useState({ start: true, end: false });
    const videoRef = useRef(video);
    videoRef.current = video;

    useGSAP(() => root.current && revealOnScroll(root.current), { scope: root });

    const byId = (id: string) => dev.find((p) => p.id === id);
    const skyro = byId("skyro");
    const dristy = byId("dristy-marketplace");
    const odia = byId("odia-iamsoubh");
    const solaris = byId("1") ?? dev.find((p) => p.title === "Solaris");
    const items = tab === "dev" ? dev : media;

    const openDrawer = (p: Project, e: React.MouseEvent<HTMLElement>) => {
        openerRef.current = e.currentTarget;
        setSel(p);
        setDrawerOpen(true);
    };
    const closeDrawer = useCallback(() => setDrawerOpen(false), []);

    // Drawer: lock scroll, focus the close button, trap Tab, Esc closes (unless the video player is on top).
    useEffect(() => {
        if (!drawerOpen) return;
        lenis?.stop();
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeRef.current?.focus();
        const el = drawerRef.current;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape" && !videoRef.current) {
                closeDrawer();
                return;
            }
            if (e.key !== "Tab" || !el || videoRef.current) return;
            const f = Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLE));
            if (f.length === 0) return;
            const a = document.activeElement as HTMLElement | null;
            if (e.shiftKey && a === f[0]) {
                e.preventDefault();
                f[f.length - 1].focus();
            } else if (!e.shiftKey && a === f[f.length - 1]) {
                e.preventDefault();
                f[0].focus();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = prevOverflow;
            lenis?.start();
            openerRef.current?.focus?.();
        };
    }, [drawerOpen, lenis, closeDrawer]);

    const syncEdge = useCallback(() => {
        const el = strip.current;
        if (!el) return;
        setEdge({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
    }, []);

    useEffect(() => {
        const el = strip.current;
        if (!el) return;
        el.scrollTo({ left: 0 });
        syncEdge();
        el.addEventListener("scroll", syncEdge, { passive: true });
        window.addEventListener("resize", syncEdge);
        return () => {
            el.removeEventListener("scroll", syncEdge);
            window.removeEventListener("resize", syncEdge);
        };
    }, [tab, syncEdge, items.length]);

    const nudge = (dir: 1 | -1) => {
        const el = strip.current;
        if (!el) return;
        const card = el.querySelector<HTMLElement>("li");
        const step = (card?.offsetWidth ?? 320) + 16;
        el.scrollBy({ left: dir * step, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    };

    const onTabKey = (e: React.KeyboardEvent, i: number) => {
        const next = e.key === "ArrowRight" ? (i + 1) % 2 : e.key === "ArrowLeft" ? (i + 1) % 2 : e.key === "Home" ? 0 : e.key === "End" ? 1 : -1;
        if (next < 0) return;
        e.preventDefault();
        setTab(TABS[next].id);
        tabRefs.current[TABS[next].id]?.focus();
    };

    const alsoWith = clients
        .filter((c) => !["Skyro Private Limited", "odia.iamsoubh.com", "Dristy Marketplace"].includes(c.name))
        .map((c) => c.name);

    const detailBtn =
        "inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-current px-4 font-mono text-[12px] uppercase tracking-[0.08em] transition-colors duration-200";

    const selEmbed = sel && (sel.link || sel.video_url) ? parseEmbed((sel.link || sel.video_url) as string) : null;
    const selLinks = sel ? linksOf(sel) : [];
    const selStack = sel ? sel.tech_stack ?? sel.tags ?? [] : [];

    return (
        <section id="work" ref={root} aria-labelledby="work-heading" className="py-16 sm:py-20 lg:py-28">
            <div className="mx-auto w-full max-w-[2400px] px-4 sm:px-6 lg:px-10">
                {/* Header band */}
                <div
                    data-ground="ink"
                    className="relative grid overflow-hidden rounded-[28px] border border-white/10 bg-ink p-6 text-snow sm:p-8 lg:min-h-[380px] lg:grid-cols-12 lg:p-12"
                >
                    <div className="relative z-10 flex min-w-0 flex-col justify-between gap-10 lg:col-span-7">
                        <SectionTitle id="work-heading" text="Systems & Shipped Proof" className="max-w-[14ch] !text-[clamp(2.25rem,6vw,5rem)] leading-[0.98]" />
                        <p className="m-0 max-w-[36ch] font-sans text-[16px] leading-[1.55] text-snow/80">
                            Websites, billing and platforms built for real businesses. Open any card for the brief, stack and links.
                        </p>
                    </div>
                    <span
                        aria-hidden="true"
                        className="pointer-events-none mt-6 block select-none text-right font-index text-[clamp(9rem,30vw,24rem)] leading-[0.78] text-lime tabular-nums lg:absolute lg:-bottom-[0.06em] lg:-right-[0.07em] lg:mt-0 lg:text-[clamp(14rem,24vw,24rem)]"
                    >
                        01
                    </span>
                </div>

                {/* Proof bento */}
                <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
                    {skyro ? (
                        <article
                            data-reveal="clip"
                            data-ground="ink"
                            className="tile flex min-w-0 flex-col justify-between gap-8 rounded-[28px] border border-white/10 bg-ink p-6 text-snow sm:p-8 lg:col-span-5"
                        >
                            <div className="relative h-24 w-40">
                                <Image src={LOGO_IMAGES.skyro} alt="Skyro Private Limited logo" fill sizes="160px" className="object-contain object-left" />
                            </div>
                            <div>
                                <h3 className="m-0 font-display text-[1.75rem] font-semibold leading-tight">{skyro.title}</h3>
                                <p className="mb-0 mt-3 max-w-[44ch] font-sans text-[15px] leading-[1.6] text-snow/75">{skyro.type}</p>
                                <button
                                    type="button"
                                    onClick={(e) => openDrawer(skyro, e)}
                                    className={`${detailBtn} mt-6 text-snow fine:hover:bg-lime fine:hover:text-ink`}
                                >
                                    Read the brief <span aria-hidden="true" className="nudge-arrow">→</span>
                                </button>
                            </div>
                        </article>
                    ) : null}

                    {dristy ? (
                        <article
                            data-reveal
                            className="tile zoom-hover flex min-w-0 flex-col overflow-hidden rounded-[28px] border border-hair bg-surface lg:col-span-7"
                        >
                            {imageOf(dristy) ? (
                                <div className="zoom-img relative aspect-[16/8] w-full overflow-hidden border-b border-hair bg-surface-2">
                                    <Image
                                        src={imageOf(dristy)}
                                        alt="Dristy Marketplace home page"
                                        fill
                                        sizes="(min-width: 1024px) 58vw, 100vw"
                                        className="object-cover object-top"
                                    />
                                </div>
                            ) : null}
                            <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8 md:flex-row md:items-end md:justify-between">
                                <div className="min-w-0">
                                    <h3 className="m-0 font-display text-[1.75rem] font-semibold leading-tight text-fg">{dristy.title}</h3>
                                    <p className="mb-0 mt-3 max-w-[48ch] font-sans text-[15px] leading-[1.6] text-muted">{dristy.description}</p>
                                </div>
                                <div className="flex shrink-0 flex-wrap gap-2">
                                    {dristy.live_url ? (
                                        <a
                                            href={dristy.live_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`${detailBtn} bg-fg text-bg no-underline fine:hover:bg-lime fine:hover:text-ink`}
                                        >
                                            {host(dristy.live_url)} <span aria-hidden="true">↗</span>
                                        </a>
                                    ) : null}
                                    <button type="button" onClick={(e) => openDrawer(dristy, e)} className={`${detailBtn} text-fg fine:hover:bg-surface-2`}>
                                        Details
                                    </button>
                                </div>
                            </div>
                        </article>
                    ) : null}

                    {odia || solaris ? (
                        <article
                            data-reveal="clip"
                            data-ground="paper"
                            className="tile grid min-w-0 gap-6 rounded-[28px] bg-sage p-6 text-ink sm:grid-cols-2 sm:p-8 lg:col-span-6"
                        >
                            {[odia, solaris].filter((p): p is Project => Boolean(p)).map((p) => (
                                <div key={p.id} className="flex min-w-0 flex-col">
                                    <h3 className="m-0 font-display text-[1.5rem] font-semibold leading-tight [overflow-wrap:anywhere]">{p.title}</h3>
                                    <p className="m-0 mt-1 font-sans text-[14px] leading-snug text-ink/80">{p.type}</p>
                                    {p.tech_stack?.length ? (
                                        <ul className="m-0 mt-3 flex list-none flex-wrap gap-1.5 p-0">
                                            {p.tech_stack.map((t) => (
                                                <li key={t} className="rounded-full border border-ink/40 px-2.5 py-1 font-mono text-[12px] uppercase tracking-[0.04em]">
                                                    {t}
                                                </li>
                                            ))}
                                        </ul>
                                    ) : null}
                                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                                        {p.live_url ? (
                                            <a
                                                href={p.live_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`${detailBtn} bg-ink text-snow no-underline fine:hover:bg-ink-2`}
                                            >
                                                Open site <span aria-hidden="true">↗</span>
                                            </a>
                                        ) : null}
                                        <button type="button" onClick={(e) => openDrawer(p, e)} className={`${detailBtn} text-ink fine:hover:bg-ink fine:hover:text-snow`}>
                                            Details
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </article>
                    ) : null}

                    <div
                        data-reveal
                        data-ground="paper"
                        className="tile flex min-h-[180px] min-w-0 flex-col justify-between rounded-[28px] bg-paper p-6 text-ink lg:col-span-3"
                    >
                        <p className="m-0 font-index text-[4rem] leading-none tabular-nums">
                            <CountUp to={15} suffix="+" />
                        </p>
                        <p className="m-0 font-mono text-[12px] uppercase tracking-[0.08em]">Clients served</p>
                    </div>
                    <div
                        data-reveal
                        data-ground="ink"
                        className="tile flex min-h-[180px] min-w-0 flex-col justify-between rounded-[28px] border border-white/10 bg-ink-2 p-6 text-snow lg:col-span-3"
                    >
                        <p className="m-0 font-index text-[2.5rem] leading-none">WEB / AND / WIN</p>
                        <p className="m-0 font-mono text-[12px] uppercase tracking-[0.08em] text-snow/70">Custom builds on three platforms</p>
                    </div>
                </div>

                {alsoWith.length > 0 ? (
                    <p data-reveal className="mb-0 mt-6 font-sans text-[14px] leading-relaxed text-muted">
                        Also worked with: {alsoWith.join(" · ")}
                    </p>
                ) : null}

                {/* Noir strip */}
                <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-hair pt-6">
                    <div role="tablist" aria-label="Project type" className="flex flex-wrap gap-2">
                        {TABS.map((t, i) => {
                            const active = tab === t.id;
                            return (
                                <button
                                    key={t.id}
                                    ref={(el) => {
                                        tabRefs.current[t.id] = el;
                                    }}
                                    type="button"
                                    role="tab"
                                    id={`work-tab-${t.id}`}
                                    aria-selected={active}
                                    aria-controls="work-strip-panel"
                                    tabIndex={active ? 0 : -1}
                                    onClick={() => setTab(t.id)}
                                    onKeyDown={(e) => onTabKey(e, i)}
                                    className={`inline-flex min-h-[44px] items-center rounded-full border px-5 font-sans text-[14px] font-semibold transition-colors duration-200 ${
                                        active ? "border-fg bg-fg text-bg" : "border-hair text-muted fine:hover:border-rule fine:hover:text-fg"
                                    }`}
                                >
                                    {t.label}
                                </button>
                            );
                        })}
                    </div>
                    <div className="flex gap-2">
                        <button
                            type="button"
                            onClick={() => nudge(-1)}
                            disabled={edge.start}
                            aria-label="Scroll projects left"
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-rule text-fg transition-colors duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 fine:hover:bg-surface-2"
                        >
                            <span aria-hidden="true">←</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => nudge(1)}
                            disabled={edge.end}
                            aria-label="Scroll projects right"
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-rule text-fg transition-colors duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 fine:hover:bg-surface-2"
                        >
                            <span aria-hidden="true">→</span>
                        </button>
                    </div>
                </div>

                <div role="tabpanel" id="work-strip-panel" aria-labelledby={`work-tab-${tab}`} className="mt-6">
                    {items.length === 0 ? (
                        <p className="m-0 rounded-[20px] border border-dashed border-hair p-8 font-sans text-[15px] text-muted">
                            Nothing listed in this archive yet.
                        </p>
                    ) : (
                        <ul
                            ref={strip}
                            tabIndex={0}
                            aria-label={`${tab === "dev" ? "Web and systems" : "Video and media"} projects, scroll sideways`}
                            className="no-scrollbar -mx-4 m-0 flex snap-x snap-mandatory list-none gap-4 overflow-x-auto scroll-pl-4 px-4 pb-2 sm:-mx-6 sm:scroll-pl-6 sm:px-6 lg:-mx-10 lg:scroll-pl-10 lg:px-10"
                        >
                            {items.map((p, i) => {
                                const key = `${tab}-${p.id}-${i}`;
                                const src = imageOf(p);
                                const logo = Boolean(LOGO_IMAGES[p.id]) && !p.image;
                                const fallback = !src || broken[key];
                                return (
                                    <li key={key} className="w-[78vw] shrink-0 snap-start sm:w-[320px] lg:w-[340px]">
                                        <button
                                            type="button"
                                            onClick={(e) => openDrawer(p, e)}
                                            aria-haspopup="dialog"
                                            aria-label={`${p.title}, open details`}
                                            data-ground="ink"
                                            className="tile tile-hover zoom-hover flex aspect-[4/5] w-full flex-col overflow-hidden rounded-[24px] border border-white/10 bg-ink text-left text-snow"
                                        >
                                            <span className="zoom-img relative block flex-1 overflow-hidden bg-ink-2">
                                                {fallback ? (
                                                    <span className="flex h-full w-full items-center justify-center p-6 text-center font-display text-[1.5rem] font-semibold">
                                                        {p.title}
                                                    </span>
                                                ) : (
                                                    <Image
                                                        src={src}
                                                        alt={`${p.title} preview`}
                                                        fill
                                                        sizes="(min-width: 1024px) 340px, 80vw"
                                                        unoptimized={!src.startsWith("/")}
                                                        onError={() => setBroken((b) => ({ ...b, [key]: true }))}
                                                        className={logo ? "object-contain p-12" : "object-cover object-top"}
                                                    />
                                                )}
                                                <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 font-mono text-[12px] tabular-nums text-snow">
                                                    {String(i + 1).padStart(2, "0")}
                                                </span>
                                            </span>
                                            <span className="flex flex-col gap-1 border-t border-white/10 p-4">
                                                <span className="flex items-center justify-between gap-3 font-display text-[1.25rem] font-semibold leading-tight">
                                                    <span className="min-w-0 [overflow-wrap:anywhere]">{p.title}</span>
                                                    <span aria-hidden="true" className="nudge-arrow shrink-0 text-lime">
                                                        ↗
                                                    </span>
                                                </span>
                                                <span className="font-sans text-[13px] leading-snug text-snow/70">
                                                    {p.type ?? p.tags?.[0] ?? (tab === "dev" ? "Web build" : "Video")}
                                                </span>
                                            </span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>
            </div>

            {/* Detail drawer */}
            <div data-open={drawerOpen ? "true" : "false"} onClick={closeDrawer} aria-hidden="true" className="drawer-scrim fixed inset-0 z-[55] bg-ink/70" />
            <div
                ref={drawerRef}
                role="dialog"
                aria-modal="true"
                aria-label={sel ? `${sel.title} details` : "Project details"}
                data-open={drawerOpen ? "true" : "false"}
                data-lenis-prevent
                data-ground="ink"
                className="drawer fixed inset-y-0 right-0 z-[56] flex w-full max-w-[520px] flex-col overflow-y-auto border-l border-white/10 bg-ink p-6 text-snow sm:p-8"
            >
                <div className="flex items-start justify-between gap-4">
                    <p className="m-0 font-mono text-[12px] uppercase tracking-[0.08em] text-snow/70">{sel?.type ?? sel?.tags?.[0] ?? "Project"}</p>
                    <button
                        ref={closeRef}
                        type="button"
                        onClick={closeDrawer}
                        aria-label="Close project details"
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-snow transition-colors duration-200 active:scale-[0.98] fine:hover:bg-white/10"
                    >
                        <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                            <path d="M5 5l14 14M19 5L5 19" />
                        </svg>
                    </button>
                </div>
                {sel ? (
                    <>
                        <h3 className="mb-0 mt-4 font-display text-[2rem] font-semibold leading-tight [overflow-wrap:anywhere]">{sel.title}</h3>
                        <dl className="m-0 mt-8 flex flex-col gap-7">
                            <div>
                                <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-lime">Brief</dt>
                                <dd className="m-0 mt-2 font-sans text-[15px] leading-[1.65] text-snow/85">{sel.description || sel.type || "No description yet."}</dd>
                            </div>
                            <div>
                                <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-lime">Stack</dt>
                                <dd className="m-0 mt-2">
                                    {selStack.length > 0 ? (
                                        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                                            {selStack.map((t) => (
                                                <li key={t} className="rounded-full border border-white/25 px-3 py-1 font-mono text-[12px] uppercase tracking-[0.04em]">
                                                    {t}
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <span className="font-sans text-[15px] text-snow/70">Stack not listed for this project yet.</span>
                                    )}
                                </dd>
                            </div>
                            <div>
                                <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-lime">Links</dt>
                                <dd className="m-0 mt-2 flex flex-col items-start gap-2">
                                    {selEmbed ? (
                                        <button
                                            type="button"
                                            onClick={() => setVideo({ url: (sel.link || sel.video_url) as string, title: sel.title })}
                                            className="inline-flex min-h-[44px] items-center rounded-full bg-lime px-5 font-sans text-[14px] font-semibold text-ink active:scale-[0.98]"
                                        >
                                            Play video
                                        </button>
                                    ) : null}
                                    {selLinks.map((l) => (
                                        <a
                                            key={l.url}
                                            href={l.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 px-5 font-sans text-[14px] font-semibold text-snow no-underline transition-colors duration-200 fine:hover:bg-white/10"
                                        >
                                            {l.label} <span aria-hidden="true">↗</span>
                                        </a>
                                    ))}
                                    {!selEmbed && selLinks.length === 0 ? (
                                        <span className="font-sans text-[15px] text-snow/70">No public link yet. Ask in the brief for a walkthrough.</span>
                                    ) : null}
                                </dd>
                            </div>
                        </dl>
                    </>
                ) : null}
            </div>

            {video && parseEmbed(video.url) ? (
                <VideoDialog embed={parseEmbed(video.url)!} title={video.title} sourceUrl={video.url} onClose={() => setVideo(null)} />
            ) : null}
        </section>
    );
}
