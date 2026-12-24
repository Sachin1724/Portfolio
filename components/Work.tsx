"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { parseEmbed } from "@/lib/embed";
import { prefersReducedMotion, registerSwissMotion, revealOnScroll } from "@/lib/motion";
import type { Project } from "@/types";
import { useContent } from "./ContentProvider";
import SectionTitle from "./SectionTitle";
import { ArrowUpRight } from "lucide-react";
import Button from "./Button";
import VideoDialog from "./VideoDialog";

registerSwissMotion();

type Tab = "dev" | "media";

const TABS: Array<{ id: Tab; label: string }> = [
    { id: "dev", label: "Web & Systems" },
    { id: "media", label: "Video & Media Archive" },
];

/** Fallback when a project has no page capture. */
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

/**
 * Browser-framed page capture that scrolls on hover and opens the live site on click.
 * A capture, not an iframe: skyrostore.in sends X-Frame-Options: DENY, and captures keep the page light.
 */
function SitePreview({ url, src, alt, sizes, aspect = "aspect-[16/10]" }: { url: string; src: string; alt: string; sizes: string; aspect?: string }) {
    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${host(url)} (opens in a new tab)`}
            className="group/preview block overflow-hidden rounded-[14px] border border-black/10 bg-white no-underline"
        >
            <span className="flex items-center gap-1.5 border-b border-black/10 bg-[#f3f4f6] px-3 py-2">
                <span className="size-2 rounded-full bg-black/20" />
                <span className="size-2 rounded-full bg-black/20" />
                <span className="size-2 rounded-full bg-black/20" />
                <span className="ml-2 truncate font-sans text-[12px] text-black/55">{host(url)}</span>
                <span className="ml-2 inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-600/10 px-2 py-0.5 font-sans text-[11px] font-semibold text-emerald-700">
                    <span className="size-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                    Live
                </span>
                <span className="ml-auto font-sans text-[12px] font-medium text-black/55 opacity-0 transition-opacity duration-200 group-hover/preview:opacity-100 group-focus-visible/preview:opacity-100">
                    Open live site
                </span>
            </span>
            <span className={`relative block w-full ${aspect}`}>
                <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes={sizes}
                    className="object-cover object-top transition-[object-position] duration-[2400ms] ease-in-out fine:group-hover/preview:object-bottom group-focus-visible/preview:object-bottom motion-reduce:transition-none"
                />
            </span>
        </a>
    );
}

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

    useGSAP(
        () => {
            if (!root.current) return;
            revealOnScroll(root.current);
            if (prefersReducedMotion()) return;
            // Container scroll (Aceternity, ported to GSAP): the Skyro frame tilts back to flat as it scrolls in.
            const tilt = root.current.querySelector("[data-tilt]");
            if (tilt) {
                gsap.fromTo(
                    tilt,
                    { rotateX: 18, scale: 0.92, transformOrigin: "50% 100%" },
                    { rotateX: 0, scale: 1, ease: "none", scrollTrigger: { trigger: tilt, start: "top 95%", end: "top 45%", scrub: 0.6 } }
                );
            }
        },
        { scope: root }
    );

    const byId = (id: string) => dev.find((p) => p.id === id);
    const skyro = byId("skyro");
    const dristy = byId("dristy-marketplace");
    const odia = byId("odia-iamsoubh");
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


    const selEmbed = sel && (sel.link || sel.video_url) ? parseEmbed((sel.link || sel.video_url) as string) : null;
    const selLinks = sel ? linksOf(sel) : [];
    const selStack = sel ? sel.tech_stack ?? sel.tags ?? [] : [];

    return (
        <section id="work" ref={root} aria-labelledby="work-heading" className="py-16 sm:py-20 lg:py-28">
            <div className="mx-auto w-full max-w-[2400px] px-5 sm:px-6 lg:px-10">
                {/* Header band */}
                <div
                    data-ground="ink"
                    className="relative flex flex-col-reverse gap-3 overflow-hidden text-fg sm:grid sm:gap-0 sm:rounded-[28px] sm:border sm:border-white/10 sm:bg-ink sm:p-8 sm:text-snow lg:min-h-[380px] lg:grid-cols-12 lg:p-12"
                >
                    <div className="relative z-10 flex min-w-0 flex-col justify-between gap-4 sm:gap-10 lg:col-span-7">
                        <SectionTitle id="work-heading" text="Systems & Shipped Proof" className="max-w-[14ch] !text-[clamp(2.25rem,6vw,5rem)] leading-[0.98]" />
                        <p className="m-0 max-w-[36ch] font-sans text-[16px] leading-[1.55] text-muted sm:text-snow/80">
                            Websites, billing and platforms built for real businesses. Open any card for the brief, stack and links.
                        </p>
                    </div>
                    <span
                        aria-hidden="true"
                        className="pointer-events-none block select-none text-left font-index text-[3.5rem] leading-[0.9] text-fg tabular-nums sm:mt-6 sm:text-right sm:text-[clamp(9rem,30vw,24rem)] sm:leading-[0.78] sm:text-lime lg:absolute lg:-bottom-[0.06em] lg:-right-[0.07em] lg:mt-0 lg:text-[clamp(14rem,24vw,24rem)]"
                    >
                        01
                    </span>
                </div>

                {/* Proof bento */}
                <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-4 lg:grid-cols-12 lg:gap-5">
                    {skyro ? (
                        <article
                            data-reveal="clip"
                            data-ground="ink"
                            className="tile flex min-w-0 flex-col justify-between gap-6 rounded-[24px] border border-white/10 bg-ink p-5 text-snow sm:gap-8 sm:rounded-[28px] sm:p-8 lg:col-span-5"
                        >
                            {skyro.live_url ? (
                                <div className="[perspective:1200px]">
                                    <div data-tilt className="will-change-transform">
                                        <SitePreview url={skyro.live_url} src="/assets/images/work/skyro.png" alt="Skyrostore home page" sizes="(min-width: 1024px) 40vw, 100vw" />
                                    </div>
                                </div>
                            ) : (
                                <div className="relative h-24 w-40">
                                    <Image src={LOGO_IMAGES.skyro} alt="Skyro Private Limited logo" fill sizes="160px" className="object-contain object-left" />
                                </div>
                            )}
                            <div>
                                <h3 className="m-0 font-display text-[1.75rem] font-semibold leading-tight">{skyro.title}</h3>
                                <p className="mb-0 mt-3 max-w-[44ch] font-sans text-[15px] leading-[1.6] text-snow/75">{skyro.description}</p>
                                <div className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap [&>*]:justify-center">
                                    {skyro.live_url ? (
                                        <Button href={skyro.live_url} target="_blank" variant="accent" size="sm" icon="external">
                                            <span className="sm:hidden">Live site</span>
                                            <span className="max-sm:hidden">{host(skyro.live_url)}</span>
                                        </Button>
                                    ) : null}
                                    <Button variant="secondary" size="sm" onClick={(e) => openDrawer(skyro, e)}>
                                        Read the brief
                                    </Button>
                                </div>
                            </div>
                        </article>
                    ) : null}

                    {dristy ? (
                        <article
                            data-reveal
                            className="tile flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-hair bg-surface sm:rounded-[28px] lg:col-span-7"
                        >
                            {imageOf(dristy) && dristy.live_url ? (
                                <div className="p-3 pb-0 sm:p-4 sm:pb-0">
                                    <SitePreview url={dristy.live_url} src={imageOf(dristy)} alt="Dristy Marketplace home page" sizes="(min-width: 1024px) 58vw, 100vw" aspect="aspect-[16/8]" />
                                </div>
                            ) : null}
                            <div className="flex flex-1 flex-col gap-5 p-5 sm:p-8 md:flex-row md:items-end md:justify-between">
                                <div className="min-w-0">
                                    <h3 className="m-0 font-display text-[1.75rem] font-semibold leading-tight text-fg">{dristy.title}</h3>
                                    <p className="mb-0 mt-3 max-w-[48ch] font-sans text-[15px] leading-[1.6] text-muted">{dristy.description}</p>
                                </div>
                                <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex sm:flex-wrap [&>*]:justify-center">
                                    {dristy.live_url ? (
                                        <Button href={dristy.live_url} target="_blank" size="sm" icon="external">
                                            <span className="sm:hidden">Live site</span>
                                            <span className="max-sm:hidden">{host(dristy.live_url)}</span>
                                        </Button>
                                    ) : null}
                                    <Button variant="secondary" size="sm" onClick={(e) => openDrawer(dristy, e)}>
                                        Details
                                    </Button>
                                </div>
                            </div>
                        </article>
                    ) : null}

                    {odia ? (
                        <article
                            data-reveal="clip"
                            data-ground="paper"
                            className="tile grid min-w-0 items-end gap-6 rounded-[24px] bg-sage p-5 text-ink sm:grid-cols-2 sm:rounded-[28px] sm:p-8 lg:col-span-6"
                        >
                            {odia.live_url && imageOf(odia) ? (
                                <SitePreview url={odia.live_url} src={imageOf(odia)} alt={`${odia.title} home page`} sizes="(min-width: 1024px) 24vw, 50vw" />
                            ) : null}
                            <div className="flex min-w-0 flex-col">
                                <h3 className="m-0 font-display text-[1.5rem] font-semibold leading-tight [overflow-wrap:anywhere]">{odia.title}</h3>
                                <p className="m-0 mt-2 font-sans text-[15px] leading-[1.55] text-ink/80">{odia.description || odia.type}</p>
                                <div className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap [&>*]:justify-center">
                                    {odia.live_url ? (
                                        <Button href={odia.live_url} target="_blank" size="sm" icon="external" className="!bg-ink !text-snow">
                                            Open site
                                        </Button>
                                    ) : null}
                                    <Button variant="secondary" size="sm" onClick={(e) => openDrawer(odia, e)} className="!border-ink/40 !text-ink">
                                        Details
                                    </Button>
                                </div>
                            </div>
                        </article>
                    ) : null}

                    <div
                        data-reveal
                        data-ground="ink"
                        className="tile flex min-h-[220px] min-w-0 flex-col justify-between gap-6 rounded-[24px] border border-white/10 bg-ink-2 p-5 text-snow sm:rounded-[28px] sm:p-8 lg:col-span-6"
                    >
                        <p className="m-0 max-w-[18ch] font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.02em]">
                            Want a site like these for your business?
                        </p>
                        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                            {["Healthcare", "Real estate", "E-commerce", "AI models", "Landing pages"].map((t) => (
                                <li key={t} className="rounded-full border border-white/20 px-3 py-1.5 font-sans text-[13px] text-snow/85">
                                    {t}
                                </li>
                            ))}
                        </ul>
                        <div className="flex flex-wrap items-center gap-4">
                            <Button href="#contact" variant="accent">
                                Book a call
                            </Button>
                            <p className="m-0 font-sans text-[14px] text-snow/70">Quoted after a short call. Work starts within 24 hours of the advance.</p>
                        </div>
                    </div>
                </div>

                {alsoWith.length > 0 ? (
                    <p data-reveal className="mb-0 mt-6 font-sans text-[14px] leading-relaxed text-muted">
                        Also worked with: {alsoWith.join(" · ")}
                    </p>
                ) : null}

                {/* Noir strip */}
                <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-hair pt-6 sm:mt-16">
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
                    <div className="hidden gap-2 sm:flex">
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
                            className="no-scrollbar -mx-5 m-0 flex snap-x snap-mandatory list-none gap-4 overflow-x-auto scroll-pl-5 px-5 pb-2 sm:-mx-6 sm:scroll-pl-6 sm:px-6 lg:-mx-10 lg:scroll-pl-10 lg:px-10"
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
                                                    <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-lime" />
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
                                        <Button key={l.url} href={l.url} target="_blank" variant="accent" size="sm" icon="external">
                                            {l.label}
                                        </Button>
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
