"use client";

import gsap from "gsap";
import { useLenis } from "lenis/react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { CONTACT_EMAIL, openCallRequest } from "@/lib/booking";
import { prefersReducedMotion, registerSwissMotion } from "@/lib/motion";
import { showToast } from "@/lib/toast";
import { BtnLabel } from "./Btn";
import { useContent } from "./ContentProvider";
import Kbd from "./Kbd";
import Magnetic from "./Magnetic";
import ScrambleText from "./ScrambleText";
import ThemeToggle from "./ThemeToggle";

registerSwissMotion();

interface NavItem {
    id: string;
    label: string;
    href: string;
}

const NAV_ITEMS: NavItem[] = [
    { id: "work", label: "Work", href: "#work" },
    { id: "services", label: "Services", href: "#services" },
    { id: "about", label: "About", href: "#about" },
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "contact", label: "Contact", href: "#contact" },
];

/** The 7 numbered sections, in page order (the rail numbers on each section). */
const SECTIONS: NavItem[] = [
    { id: "work", label: "Work", href: "#work" },
    { id: "clients", label: "Clients", href: "#clients" },
    { id: "services", label: "Services", href: "#services" },
    { id: "about", label: "About", href: "#about" },
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "stats", label: "Stack", href: "#stats" },
    { id: "contact", label: "Contact", href: "#contact" },
];

const pad = (n: number) => String(n).padStart(2, "0");
const CONDENSE_AT = 140;
const EXPAND_AT = 60;
const FOCUSABLE = "a[href], button:not([disabled])";

/**
 * Navigation. Desktop: full bar at the top, condenses (one reversible GSAP tween) into a floating bar once scrolled.
 * Phone: always the condensed bar. Menu opens a 3 card panel (Work, Services, Contact) under the bar.
 */
export default function Nav() {
    const { projects, packages, social } = useContent();
    const barRef = useRef<HTMLElement>(null);
    const innerRef = useRef<HTMLDivElement>(null);
    const navListRef = useRef<HTMLUListElement>(null);
    const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
    const indicatorRef = useRef<HTMLSpanElement>(null);
    const progressRef = useRef<HTMLDivElement>(null);
    const menuBtnRef = useRef<HTMLButtonElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const condRef = useRef(false);
    const barP = useRef({ p: 0 });
    const panelQ = useRef({ q: 0 });
    const [activeId, setActiveId] = useState<string>("");
    const [open, setOpen] = useState(false);
    const [shortcut, setShortcut] = useState("Ctrl K");

    const updateProgress = useCallback((progress?: number) => {
        const bar = progressRef.current;
        if (!bar) return;
        if (prefersReducedMotion()) {
            bar.style.transform = "scaleX(0)";
            return;
        }
        const ratio =
            typeof progress === "number" && Number.isFinite(progress)
                ? progress
                : window.scrollY /
                  Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        bar.style.transform = `scaleX(${Math.max(0, Math.min(1, ratio)).toFixed(4)})`;
    }, []);

    const lenis = useLenis((instance) => {
        updateProgress(instance.progress);
    });

    // Condense / expand: one proxy value p (0 = full bar, 1 = floating bar), tweened both ways.
    // Interrupt-safe: a new tween starts from the current p. Layout is untouched (fixed bar + constant spacer).
    const renderBar = useCallback(() => {
        const bar = barRef.current;
        const inner = innerRef.current;
        if (!bar || !inner) return;
        const { p } = barP.current;
        const lg = window.matchMedia("(min-width: 1024px)").matches;
        if (!lg || p <= 0 || p >= 1) {
            bar.style.width = bar.style.top = bar.style.height = bar.style.borderRadius = "";
            inner.style.opacity = "";
            bar.dataset.state = p >= 1 ? "scrolled" : "top";
            return;
        }
        const vw = document.documentElement.clientWidth;
        const w1 = Math.min(720, vw - 32);
        const lerp = (a: number, b: number) => a + (b - a) * p;
        bar.style.width = `${lerp(vw, w1)}px`;
        bar.style.top = `${lerp(0, 12)}px`;
        bar.style.height = `${lerp(64, 56)}px`;
        bar.style.borderRadius = `${lerp(0, 14)}px`;
        bar.dataset.state = p < 0.5 ? "top" : "scrolled";
        inner.style.opacity = String(Math.abs(2 * p - 1));
    }, []);

    const applyCondensed = useCallback(
        (next: boolean, animate: boolean) => {
            condRef.current = next;
            const to = next ? 1 : 0;
            gsap.killTweensOf(barP.current);
            if (!animate || prefersReducedMotion()) {
                barP.current.p = to;
                renderBar();
                return;
            }
            gsap.to(barP.current, {
                p: to,
                duration: 0.5 * Math.max(0.4, Math.abs(to - barP.current.p)),
                ease: "swissInOut",
                onUpdate: renderBar,
            });
        },
        [renderBar]
    );

    useEffect(() => {
        if (window.scrollY > CONDENSE_AT) applyCondensed(true, false);
        const onScroll = () => {
            const y = window.scrollY;
            if (!condRef.current && y > CONDENSE_AT) applyCondensed(true, true);
            else if (condRef.current && y < EXPAND_AT) applyCondensed(false, true);
        };
        const onResize = () => renderBar();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onResize);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onResize);
        };
    }, [applyCondensed, renderBar]);

    // Panel height: open 450ms, close 280ms, both tweened from the current value.
    useLayoutEffect(() => {
        const panel = panelRef.current;
        if (!panel) return;
        const q = panelQ.current;
        const inst = prefersReducedMotion();
        gsap.killTweensOf(q);
        const apply = () => {
            if (q.q <= 0) {
                panel.style.visibility = "hidden";
                panel.style.height = "0px";
            } else {
                panel.style.visibility = "visible";
                panel.style.height = q.q >= 1 ? "auto" : `${q.q * Number(panel.dataset.h)}px`;
            }
            panel.style.overflowY = q.q >= 1 ? "auto" : "hidden";
        };
        if (open) {
            panel.style.height = "auto";
            panel.style.visibility = "visible";
            panel.dataset.h = String(panel.getBoundingClientRect().height);
            panel.style.height = `${q.q * Number(panel.dataset.h)}px`;
        }
        if (inst) {
            q.q = open ? 1 : 0;
            apply();
            return;
        }
        gsap.to(q, {
            q: open ? 1 : 0,
            duration: open ? 0.45 : 0.28,
            ease: "swissInOut",
            onUpdate: apply,
        });
    }, [open]);

    const syncIndicator = useCallback(() => {
        const indicator = indicatorRef.current;
        const list = navListRef.current;
        if (!indicator || !list) return;
        const targetLink = activeId ? linkRefs.current[activeId] : null;
        if (!targetLink || list.clientWidth === 0) {
            indicator.style.opacity = "0";
            return;
        }
        const scaleX = targetLink.offsetWidth / list.clientWidth;
        indicator.style.opacity = "1";
        indicator.style.transform = `translate3d(${targetLink.offsetLeft}px, 0, 0) scaleX(${scaleX.toFixed(4)})`;
    }, [activeId]);

    useEffect(() => {
        syncIndicator();
        const list = navListRef.current;
        window.addEventListener("resize", syncIndicator);
        if (!list || typeof ResizeObserver === "undefined") {
            return () => window.removeEventListener("resize", syncIndicator);
        }
        const ro = new ResizeObserver(syncIndicator);
        ro.observe(list);
        return () => {
            ro.disconnect();
            window.removeEventListener("resize", syncIndicator);
        };
    }, [syncIndicator]);

    useEffect(() => {
        updateProgress();
        const onScrollOrResize = () => updateProgress();
        window.addEventListener("scroll", onScrollOrResize, { passive: true });
        window.addEventListener("resize", onScrollOrResize);
        return () => {
            window.removeEventListener("scroll", onScrollOrResize);
            window.removeEventListener("resize", onScrollOrResize);
        };
    }, [updateProgress]);

    useEffect(() => {
        if (/Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent)) {
            setShortcut("⌘K");
        }
    }, []);

    // Active section observer. Unnumbered bands (channel, tools) keep the last section.
    useEffect(() => {
        const ids = new Set(SECTIONS.map((s) => s.id));
        const elements = [...SECTIONS.map((s) => s.id), "channel"]
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => Boolean(el));
        if (elements.length === 0) return;

        const visibleHeights = new Map<string, number>();
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) visibleHeights.set(entry.target.id, entry.intersectionRect.height);
                    else visibleHeights.delete(entry.target.id);
                }
                let bestId = "";
                let bestHeight = 0;
                for (const [id, height] of visibleHeights) {
                    if (height > bestHeight) {
                        bestHeight = height;
                        bestId = id;
                    }
                }
                if (bestId && ids.has(bestId)) setActiveId(bestId);
                else if (!bestId && window.scrollY < 400) setActiveId("");
            },
            { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
        );
        elements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    // Open panel: stop scrolling, Escape closes, click outside closes, Tab stays inside, focus in then back out.
    useEffect(() => {
        if (!open) return;
        lenis?.stop();
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const panel = panelRef.current;
        const btn = menuBtnRef.current;
        panel?.querySelector<HTMLElement>("a[href]")?.focus();

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setOpen(false);
                return;
            }
            if (e.key !== "Tab" || !panel || !btn) return;
            const els = [btn, ...Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE))].filter((el) => el.getClientRects().length > 0);
            const first = els[0];
            const last = els[els.length - 1];
            const a = document.activeElement as HTMLElement | null;
            if (!a || !els.includes(a)) {
                e.preventDefault();
                (e.shiftKey ? last : first).focus();
            } else if (e.shiftKey && a === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && a === last) {
                e.preventDefault();
                first.focus();
            }
        };
        const onDown = (e: PointerEvent) => {
            if (!barRef.current?.contains(e.target as Node)) setOpen(false);
        };
        window.addEventListener("keydown", onKey);
        document.addEventListener("pointerdown", onDown);
        return () => {
            window.removeEventListener("keydown", onKey);
            document.removeEventListener("pointerdown", onDown);
            document.body.style.overflow = prevOverflow;
            lenis?.start();
            btn?.focus();
        };
    }, [open, lenis]);

    // Close the panel (restoring scroll), then run the action.
    const closeThen = (fn?: () => void) => {
        flushSync(() => setOpen(false));
        fn?.();
    };

    const scrollToHref = (e: React.MouseEvent<HTMLAnchorElement>, href: string, close = false) => {
        const targetEl = document.getElementById(href.replace(/^#/, ""));
        if (!targetEl) return;
        e.preventDefault();
        const focusTarget = (targetEl.querySelector("h1, h2") as HTMLElement | null) ?? targetEl;
        if (!focusTarget.hasAttribute("tabindex")) focusTarget.setAttribute("tabindex", "-1");

        const go = () => {
            if (lenis && !prefersReducedMotion()) {
                // The panel's effect cleanup (which restarts Lenis) can run after this, so start it here.
                document.body.style.overflow = "";
                lenis.start();
                lenis.scrollTo(targetEl, {
                    force: true,
                    onComplete: () => focusTarget.focus({ preventScroll: true }),
                });
            } else {
                document.body.style.overflow = "";
                const top = targetEl.getBoundingClientRect().top + window.scrollY - 72;
                window.scrollTo({ top, behavior: "auto" });
                focusTarget.focus({ preventScroll: true });
            }
        };
        if (close) closeThen(go);
        else go();
    };

    const openCommandMenu = () => window.dispatchEvent(new CustomEvent("command-menu:open"));

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(CONTACT_EMAIL);
            showToast("Email copied");
        } catch {
            showToast(`Copy failed. Email: ${CONTACT_EMAIL}`);
        }
    };

    const activeIdx = SECTIONS.findIndex((s) => s.id === activeId);
    const readout = `${pad(activeIdx + 1)} / ${pad(SECTIONS.length)} ${activeIdx >= 0 ? SECTIONS[activeIdx].label.toUpperCase() : "INTRO"}`;

    const devProjects = projects.DEV_PROJECTS;
    const thumbProject = devProjects.find((p) => p.id === "odia-iamsoubh") ?? devProjects.find((p) => p.image);
    const archHref = packages[0] ? `/architecture/${packages[0].emailSubject}` : "/architecture/landing";
    const plink = "inline-flex min-h-[44px] items-center gap-1 font-sans text-[14px] text-fg no-underline";

    return (
        <header>
            <div className="nav-spacer" aria-hidden="true" />
            <nav
                ref={barRef}
                aria-label="Primary"
                data-state="top"
                className="nav-bar"
            >
                <div ref={innerRef} className="nav-in">
                    <div className="flex min-w-0 items-center gap-3 lg:justify-self-start">
                        <a
                            href="#main"
                            onClick={(e) => scrollToHref(e, "#main")}
                            className="inline-flex min-h-[44px] items-center whitespace-nowrap font-display text-[1.125rem] tracking-[-0.02em] text-fg no-underline"
                        >
                            Sachin Dada
                        </a>
                        <span className="nav-full items-center gap-2 font-mono text-[12px] tracking-[0.02em] text-muted tabular-nums">
                            <span aria-hidden="true" className="inline-block h-2 w-2 shrink-0 bg-accent" />
                            <span className="whitespace-nowrap">Available for projects</span>
                        </span>
                        <span
                            className="nav-cond min-w-0 items-center whitespace-nowrap font-mono text-[12px] tracking-[0.02em] text-muted tabular-nums"
                            data-testid="nav-readout"
                        >
                            <ScrambleText key={readout} text={readout} trigger="load" />
                        </span>
                    </div>

                    <ul
                        ref={navListRef}
                        className="nav-full relative m-0 list-none items-center gap-1 p-0"
                    >
                        {NAV_ITEMS.map((item) => {
                            const isActive = activeId === item.id;
                            return (
                                <li key={item.id}>
                                    <a
                                        ref={(el) => {
                                            linkRefs.current[item.id] = el;
                                        }}
                                        href={item.href}
                                        onClick={(e) => scrollToHref(e, item.href)}
                                        aria-current={isActive ? "location" : undefined}
                                        className={`inline-flex min-h-[44px] items-center px-3 font-sans text-[14px] font-medium no-underline transition-colors duration-150 ${
                                            isActive ? "text-fg" : "text-muted hover:text-fg"
                                        }`}
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            );
                        })}
                        <span
                            ref={indicatorRef}
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left bg-accent"
                            style={{
                                opacity: 0,
                                transform: "translate3d(0, 0, 0) scaleX(0)",
                                transition: "transform 300ms var(--ease-in-out), opacity 180ms var(--ease-out)",
                            }}
                        />
                    </ul>

                    <div className="flex items-center gap-2 lg:justify-self-end">
                        <button
                            type="button"
                            onClick={openCommandMenu}
                            aria-label={`Open command menu (${shortcut})`}
                            className="nav-full h-11 items-center rounded-[8px] border border-hair bg-surface px-3 font-mono text-[12px] tracking-[0.02em] text-muted tabular-nums transition-colors duration-150 hover:border-rule hover:text-fg"
                        >
                            <span className="inline-flex items-center gap-1" aria-hidden="true">
                                {shortcut === "⌘K" ? <Kbd>⌘</Kbd> : <Kbd>Ctrl</Kbd>}
                                <Kbd>K</Kbd>
                            </span>
                        </button>
                        <button
                            ref={menuBtnRef}
                            type="button"
                            aria-expanded={open}
                            aria-controls="nav-panel"
                            onClick={() => setOpen((v) => !v)}
                            className="nav-menu-btn nav-cond h-11 items-center gap-2 rounded-[10px] border border-rule bg-bg px-3 font-mono text-[12px] tracking-[0.02em] text-fg"
                        >
                            <span className="sr-only">Menu</span>
                            <span aria-hidden="true" className="nav-roll w-[3.2em] text-left">
                                <span className="nav-roll-in">
                                    <span>Menu</span>
                                    <span>Close</span>
                                </span>
                            </span>
                        </button>
                        <ThemeToggle className="max-sm:!hidden !rounded-[8px]" />
                        <Magnetic className="hidden sm:inline-block">
                            <a
                                href="#contact"
                                onClick={(e) => scrollToHref(e, "#contact")}
                                className="btn btn-primary btn-sm inline-flex whitespace-nowrap !rounded-[10px]"
                            >
                                <BtnLabel>Start a project</BtnLabel>
                            </a>
                        </Magnetic>
                    </div>
                </div>

                <div
                    id="nav-panel"
                    ref={panelRef}
                    role="region"
                    aria-label="Site menu"
                    data-open={open ? "true" : "false"}
                    data-lenis-prevent
                    className="nav-panel text-fg"
                >
                    <div className="p-4 sm:p-5">
                        <ul className="m-0 grid list-none grid-cols-1 p-0 lg:grid-cols-7">
                            {SECTIONS.map((s, i) => {
                                const isActive = activeId === s.id;
                                return (
                                    <li key={s.id} className="border-b border-hair lg:border-b-0 lg:border-r lg:last:border-r-0">
                                        <a
                                            href={s.href}
                                            onClick={(e) => scrollToHref(e, s.href, true)}
                                            aria-current={isActive ? "location" : undefined}
                                            className="flex min-h-[48px] items-center gap-3 font-mono text-[12px] tracking-[0.02em] text-fg no-underline max-lg:text-[14px] lg:justify-center lg:px-1"
                                        >
                                            {isActive ? (
                                                <span aria-hidden="true" className="inline-block h-2 w-2 shrink-0 bg-accent" />
                                            ) : null}
                                            <span className="tabular-nums text-muted">{pad(i + 1)}</span>
                                            <span>{s.label}</span>
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>

                        <div className="mt-4 grid grid-cols-1 gap-2 lg:grid-cols-3">
                            <section className="nav-card rounded-[12px] border border-hair bg-surface p-4" style={{ "--i": 0 } as React.CSSProperties} aria-labelledby="nav-c1">
                                <h2 id="nav-c1" className="m-0 mb-3 font-mono text-[12px] font-medium tracking-[0.02em] text-muted">
                                    01 WORK
                                </h2>
                                {thumbProject?.image ? (
                                    <a
                                        href={thumbProject.live_url ?? "#work"}
                                        target={thumbProject.live_url ? "_blank" : undefined}
                                        rel={thumbProject.live_url ? "noopener noreferrer" : undefined}
                                        aria-label={`Open ${thumbProject.title}`}
                                        className="nav-thumb mb-3 block overflow-hidden rounded-[8px] border border-hair"
                                    >
                                        <Image
                                            src={thumbProject.image}
                                            alt={`Screenshot of ${thumbProject.title}`}
                                            width={320}
                                            height={180}
                                            sizes="(min-width: 1024px) 240px, 90vw"
                                            className="block aspect-video h-auto w-full object-cover object-top"
                                        />
                                    </a>
                                ) : null}
                                <ul className="m-0 flex list-none flex-col p-0">
                                    {devProjects.map((p) => (
                                        <li key={p.id}>
                                            {p.live_url ? (
                                                <a href={p.live_url} target="_blank" rel="noopener noreferrer" className={plink}>
                                                    <span className="link-underline">{p.title}</span>
                                                    <span aria-hidden="true">↗</span>
                                                </a>
                                            ) : (
                                                <a href="#work" onClick={(e) => scrollToHref(e, "#work", true)} className={plink}>
                                                    <span className="link-underline">{p.title}</span>
                                                </a>
                                            )}
                                        </li>
                                    ))}
                                    <li>
                                        <a href="#work" onClick={(e) => scrollToHref(e, "#work", true)} className={`${plink} font-medium`}>
                                            <span className="link-underline">See all work</span>
                                        </a>
                                    </li>
                                </ul>
                            </section>

                            <section className="nav-card rounded-[12px] border border-hair bg-surface p-4" style={{ "--i": 1 } as React.CSSProperties} aria-labelledby="nav-c2">
                                <h2 id="nav-c2" className="m-0 mb-3 font-mono text-[12px] font-medium tracking-[0.02em] text-muted">
                                    02 SERVICES
                                </h2>
                                <ul className="m-0 flex list-none flex-col p-0">
                                    {packages.map((pkg, i) => (
                                        <li key={pkg.id}>
                                            <a
                                                href="#services"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    closeThen(() =>
                                                        window.dispatchEvent(new CustomEvent("services:goto", { detail: i }))
                                                    );
                                                }}
                                                className={plink}
                                            >
                                                <span className="link-underline">{pkg.name}</span>
                                            </a>
                                        </li>
                                    ))}
                                    <li>
                                        <Link
                                            href={archHref}
                                            onClick={() => closeThen()}
                                            className={`${plink} font-medium`}
                                        >
                                            <span className="link-underline">See the architecture</span>
                                        </Link>
                                    </li>
                                </ul>
                            </section>

                            <section className="nav-card rounded-[12px] border border-hair bg-surface p-4" style={{ "--i": 2 } as React.CSSProperties} aria-labelledby="nav-c3">
                                <h2 id="nav-c3" className="m-0 mb-3 font-mono text-[12px] font-medium tracking-[0.02em] text-muted">
                                    03 CONTACT
                                </h2>
                                <ul className="m-0 flex list-none flex-col p-0">
                                    <li>
                                        <a href="#contact" onClick={(e) => scrollToHref(e, "#contact", true)} className={`${plink} font-medium`}>
                                            <span className="link-underline">Start a project</span>
                                        </a>
                                    </li>
                                    <li>
                                        <button type="button" onClick={() => closeThen(() => openCallRequest())} className={`${plink} bg-transparent p-0`}>
                                            <span className="link-underline">Request a call</span>
                                        </button>
                                    </li>
                                    <li>
                                        <button type="button" onClick={copyEmail} className={`${plink} bg-transparent p-0`}>
                                            <span className="link-underline">Copy email</span>
                                        </button>
                                    </li>
                                    {social.map((s) => (
                                        <li key={s.name}>
                                            <a href={s.url} target="_blank" rel="noopener noreferrer" className={plink}>
                                                <span className="link-underline">{s.name}</span>
                                                <span aria-hidden="true">↗</span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                                <button
                                    type="button"
                                    onClick={() => closeThen(openCommandMenu)}
                                    className="mt-3 inline-flex min-h-[44px] items-center gap-2 bg-transparent p-0 font-mono text-[12px] tracking-[0.02em] text-muted"
                                >
                                    <span className="inline-flex items-center gap-1" aria-hidden="true">
                                        {shortcut === "⌘K" ? <Kbd>⌘</Kbd> : <Kbd>Ctrl</Kbd>}
                                        <Kbd>K</Kbd>
                                    </span>
                                    <span>Jump anywhere</span>
                                    <span className="sr-only">Open command menu</span>
                                </button>
                                <div className="mt-2 sm:hidden">
                                    <ThemeToggle className="!rounded-[8px]" />
                                </div>
                            </section>
                        </div>
                    </div>
                </div>

                <div
                    ref={progressRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent motion-reduce:hidden"
                    style={{ transform: "scaleX(0)" }}
                />
            </nav>
        </header>
    );
}
