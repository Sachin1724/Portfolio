"use client";

import { useLenis } from "lenis/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { BtnRec } from "./Btn";
import dynamic from "next/dynamic";
import ThemeToggle from "./ThemeToggle";
import VenomBtn from "./VenomBtn";

// WebGL Venom button, client-only; the CSS pill shows until it loads (and if WebGL is missing).
const VenomWebGL = dynamic(() => import("./VenomWebGL"), {
    ssr: false,
    loading: () => <VenomBtn href="#contact">Email me</VenomBtn>,
});

interface NavItem {
    id: string;
    label: string;
    href: string;
    hideBelowSm?: boolean;
}

const NAV_ITEMS: NavItem[] = [
    { id: "work", label: "Work", href: "#work" },
    { id: "about", label: "About", href: "#about", hideBelowSm: true },
    { id: "experience", label: "Experience", href: "#experience", hideBelowSm: true },
    { id: "channel", label: "Channel", href: "#channel", hideBelowSm: true },
    { id: "services", label: "Services", href: "#services" },
    { id: "contact", label: "Contact", href: "#contact" },
];

const BRIEF_MAILTO =
    "mailto:sachinmallickff.19@gmail.com?subject=Project%20Brief%20-%20Sachin%20Dada";

/**
 * Formats vertical scroll offset into a 25fps NLE timecode string (HH:MM:SS:FF).
 */
function formatTimecode(scrollY: number): string {
    const totalFrames = Math.max(0, Math.round(scrollY / 8));
    const ff = totalFrames % 25;
    const totalSeconds = Math.floor(totalFrames / 25);
    const ss = totalSeconds % 60;
    const totalMinutes = Math.floor(totalSeconds / 60);
    const mm = totalMinutes % 60;
    const hh = Math.floor(totalMinutes / 60) % 100;

    const pad = (n: number) => String(n).padStart(2, "0");
    return `TC ${pad(hh)}:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
}

/**
 * Fixed top Swiss navigation rail with live scroll timecode and ink ground polarity.
 */
export default function Nav() {
    const navRef = useRef<HTMLElement>(null);
    const timecodeRef = useRef<HTMLSpanElement>(null);
    const [activeId, setActiveId] = useState<string>("");

    const lenis = useLenis((instance) => {
        if (timecodeRef.current) {
            timecodeRef.current.textContent = formatTimecode(instance.scroll);
        }
    });

    useEffect(() => {
        const updateFromWindow = () => {
            if (timecodeRef.current) {
                timecodeRef.current.textContent = formatTimecode(window.scrollY);
            }
        };

        updateFromWindow();
        window.addEventListener("scroll", updateFromWindow, { passive: true });
        return () => window.removeEventListener("scroll", updateFromWindow);
    }, []);

    useEffect(() => {
        const navIds = new Set(NAV_ITEMS.map((item) => item.id));
        const observedIds = [...NAV_ITEMS.map((item) => item.id), "process"];
        const elements = observedIds
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => Boolean(el));
        if (elements.length === 0) return;

        const visibleHeights = new Map<string, number>();

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        visibleHeights.set(
                            entry.target.id,
                            entry.intersectionRect.height
                        );
                    } else {
                        visibleHeights.delete(entry.target.id);
                    }
                }

                let bestId = "";
                let bestHeight = 0;
                for (const [id, height] of visibleHeights) {
                    if (height > bestHeight) {
                        bestHeight = height;
                        bestId = id;
                    }
                }

                if (!bestId || !navIds.has(bestId)) {
                    setActiveId("");
                } else {
                    setActiveId(bestId);
                }
            },
            {
                rootMargin: "-30% 0px -55% 0px",
                threshold: [0, 0.25, 0.5],
            }
        );

        elements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    const handleAnchorClick = (
        e: React.MouseEvent<HTMLAnchorElement>,
        href: string
    ) => {
        const targetId = href.replace(/^#/, "");
        const targetEl = document.getElementById(targetId);
        if (!targetEl) return;

        e.preventDefault();
        const navHeight = (navRef.current?.offsetHeight ?? 44) + 24;
        const focusTarget =
            (targetEl.querySelector("h1, h2") as HTMLElement | null) ?? targetEl;

        if (!focusTarget.hasAttribute("tabindex")) {
            focusTarget.setAttribute("tabindex", "-1");
        }

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (lenis && !reduceMotion) {
            // Lenis already subtracts the section's CSS scroll-margin-top (72px, globals.css).
            lenis.scrollTo(targetEl, {
                onComplete: () => {
                    focusTarget.focus({ preventScroll: true });
                },
            });
        } else {
            const top =
                targetEl.getBoundingClientRect().top + window.scrollY - navHeight;
            window.scrollTo({ top, behavior: "auto" });
            focusTarget.focus({ preventScroll: true });
        }
    };

    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [ind, setInd] = useState<{ left: number; width: number } | null>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const menuBtnRef = useRef<HTMLButtonElement>(null);
    const sheetRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let last = window.scrollY;
        const onScroll = () => {
            const y = window.scrollY;
            setScrolled(y > 40);
            // Hide going down past the hero, return on any upward scroll.
            if (y <= 40) setHidden(false);
            else if (y - last > 8 && y > 200) setHidden(true);
            else if (last - y > 8) setHidden(false);
            if (Math.abs(y - last) > 8) last = y;
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Slide the lime pill under the active link.
    useLayoutEffect(() => {
        const place = () => {
            const a = listRef.current?.querySelector<HTMLElement>('a[aria-current="location"]');
            const li = a?.parentElement;
            setInd(li ? { left: li.offsetLeft, width: li.offsetWidth } : null);
        };
        place();
        window.addEventListener("resize", place);
        return () => window.removeEventListener("resize", place);
    }, [activeId]);

    // Mobile sheet: lock scroll, Esc closes, focus moves in and back out.
    useEffect(() => {
        if (!open) return;
        lenis?.stop();
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        sheetRef.current?.querySelector<HTMLElement>("a")?.focus();
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        window.addEventListener("keydown", onKey);
        const btn = menuBtnRef.current;
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = prevOverflow;
            lenis?.start();
            btn?.focus();
        };
    }, [open, lenis]);

    const surface = scrolled ? "bg-ink/85 border-paper/15" : "bg-paper/[0.07] border-paper/15";
    const capsule = `backdrop-blur-xl border rounded-full transition-colors duration-200 ${surface}`;

    return (
        <header
            ref={navRef}
            data-ground="ink"
            className={`pointer-events-none fixed inset-x-0 top-3 z-50 text-[var(--fg)] transition-transform duration-300 ease-out motion-reduce:transition-none ${open ? "" : `focus-within:translate-y-0 ${hidden ? "-translate-y-[130%]" : ""}`}`}
        >
            <nav
                aria-label="Primary"
                className="swiss-container flex items-center justify-between gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr]"
            >
                <a
                    href="#main"
                    onClick={(e) => handleAnchorClick(e, "#main")}
                    className={`pointer-events-auto inline-flex h-11 items-center px-5 font-display text-[0.95rem] uppercase leading-none tracking-[0.005em] text-paper no-underline lg:justify-self-start ${capsule}`}
                >
                    SACHIN DADA
                </a>

                <ul
                    ref={listRef}
                    className={`pointer-events-auto relative m-0 hidden list-none items-center gap-1 p-1 lg:flex ${capsule}`}
                >
                    {ind && (
                        <li
                            aria-hidden="true"
                            className="absolute bottom-1 top-1 rounded-full bg-lime transition-[left,width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
                            style={{ left: ind.left, width: ind.width }}
                        />
                    )}
                    {NAV_ITEMS.map((item) => {
                        const isActive = activeId === item.id;
                        return (
                            <li key={item.id} className="relative z-[1]">
                                <a
                                    href={item.href}
                                    onClick={(e) => handleAnchorClick(e, item.href)}
                                    aria-current={isActive ? "location" : undefined}
                                    className={`inline-flex h-9 items-center rounded-full px-4 font-body text-[14px] font-medium no-underline transition-colors duration-200 ${
                                        isActive ? "text-[#111111]" : "text-paper/80 hover:text-paper"
                                    }`}
                                >
                                    {item.label}
                                </a>
                            </li>
                        );
                    })}
                </ul>

                <div className="pointer-events-auto flex items-center gap-2 lg:justify-self-end">
                    <span
                        className={`hidden h-11 items-center gap-2 px-4 xl:inline-flex ${capsule}`}
                        aria-hidden="true"
                    >
                        <span className="rec-dot h-2 w-2 rounded-full bg-rec shadow-[0_0_8px_2px_rgba(255,59,47,0.8)]" />
                        <span ref={timecodeRef} className="font-mono text-meta uppercase tabular-nums text-paper/70">
                            TC 00:00:00:00
                        </span>
                    </span>
                    <ThemeToggle className={capsule} />
                    <div className="relative h-11 w-[150px] shrink-0">
                        {/* oversized stage so tendrils can reach past the pill without shifting the layout */}
                        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[460px] -translate-x-1/2 -translate-y-1/2">
                            <VenomWebGL
                                text="Email me"
                                link={BRIEF_MAILTO}
                                buttonHeight={44}
                                sidePadding={22}
                                customCursor={false}
                                quality="balanced"
                                font={{ fontSize: "14px", fontWeight: 600 }}
                            />
                        </div>
                    </div>
                    <button
                        ref={menuBtnRef}
                        type="button"
                        aria-expanded={open}
                        aria-controls="nav-sheet"
                        aria-label={open ? "Close menu" : "Open menu"}
                        onClick={() => setOpen((v) => !v)}
                        className={`inline-flex h-11 w-11 items-center justify-center text-paper lg:hidden ${capsule}`}
                    >
                        <span aria-hidden="true" className="relative block h-3 w-5">
                            <span className={`absolute left-0 h-[1.5px] w-5 bg-current transition-transform duration-200 ${open ? "top-[5px] rotate-45" : "top-0"}`} />
                            <span className={`absolute left-0 h-[1.5px] w-5 bg-current transition-transform duration-200 ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
                        </span>
                    </button>
                </div>
            </nav>

            <div
                id="nav-sheet"
                ref={sheetRef}
                role="dialog"
                aria-modal="true"
                aria-label="Menu"
                hidden={!open}
                className={`pointer-events-auto fixed inset-0 -z-10 ${open ? "flex" : "hidden"} flex-col justify-between bg-ink/95 px-6 pb-8 pt-28 backdrop-blur-2xl lg:!hidden`}
            >
                <ul className="m-0 flex list-none flex-col gap-1 p-0">
                    {NAV_ITEMS.map((item, i) => (
                        <li key={item.id}>
                            <a
                                href={item.href}
                                onClick={(e) => {
                                    handleAnchorClick(e, item.href);
                                    setOpen(false);
                                }}
                                aria-current={activeId === item.id ? "location" : undefined}
                                className={`flex min-h-[56px] items-baseline gap-4 font-serif text-[2.75rem] leading-[1.1] no-underline ${
                                    activeId === item.id ? "italic text-lime-ink" : "text-paper"
                                }`}
                            >
                                <span className="font-mono text-[12px] not-italic text-paper/50">0{i + 1}</span>
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="flex flex-col gap-4">
                    <BtnRec href={BRIEF_MAILTO} className="w-full">
                        Send a project brief
                    </BtnRec>
                    <ThemeToggle className={`self-start ${capsule}`} />
                    <p className="m-0 inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.08em] text-paper/60">
                        <span aria-hidden="true" className="rec-dot h-2 w-2 rounded-full bg-rec shadow-[0_0_8px_2px_rgba(255,59,47,0.8)]" />
                        Open for freelance work
                    </p>
                </div>
            </div>
        </header>
    );
}
