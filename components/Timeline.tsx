"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { baseName, CHAPTERS } from "@/lib/chapters";

gsap.registerPlugin(ScrollTrigger);

const pad = (n: number) => String(n).padStart(2, "0");
/** Scroll position as 24fps timecode, 1px = 1 frame. A position readout, not a duration. */
const timecode = (px: number) => {
    const f = Math.max(0, Math.round(px));
    return `${pad(Math.floor(f / 86400))}:${pad(Math.floor(f / 1440) % 60)}:${pad(Math.floor(f / 24) % 60)}:${pad(f % 24)}`;
};

/**
 * Bottom timeline bar (desktop) with scroll playhead, chapter clips as real
 * anchor links, and the Pause motion transport (html[data-motion="off"]).
 * Below lg: a 3px progress line and a compact transport button.
 */
export default function Timeline() {
    const lenis = useLenis();
    const clipsRef = useRef<HTMLDivElement>(null);
    const playheadRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);
    const tcRef = useRef<HTMLSpanElement>(null);
    const pausedLoops = useRef<gsap.core.Animation[]>([]);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        const wrap = clipsRef.current;
        if (!wrap) return;
        const clips = Array.from(
            wrap.querySelectorAll<HTMLAnchorElement>("a[data-chapter]")
        );
        let spans: { top: number; height: number }[] = [];
        let total = 1;

        const measure = () => {
            spans = CHAPTERS.map((c) => {
                const el = document.getElementById(c.id);
                if (!el) return { top: 0, height: 0 };
                const r = el.getBoundingClientRect();
                return { top: r.top + window.scrollY, height: r.height };
            });
            total = spans.reduce((a, s) => a + s.height, 0) || 1;
            clips.forEach((el, i) => {
                el.style.flexGrow = String(spans[i].height || 1);
            });
        };

        const update = () => {
            const y = window.scrollY;
            const probe = y + window.innerHeight * 0.5;
            let active = 0;
            spans.forEach((s, i) => {
                if (s.top <= probe) active = i;
            });
            const s = spans[active];
            const frac =
                s && s.height
                    ? Math.min(1, Math.max(0, (probe - s.top) / s.height))
                    : 0;
            const before = spans
                .slice(0, active)
                .reduce((a, b) => a + b.height, 0);
            const pos = (before + frac * (s?.height ?? 0)) / total;
            if (playheadRef.current) {
                playheadRef.current.style.left = `${pos * 100}%`;
            }
            const max =
                document.documentElement.scrollHeight - window.innerHeight;
            if (lineRef.current) {
                lineRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
            }
            if (tcRef.current) tcRef.current.textContent = timecode(y);
            clips.forEach((el, i) => {
                if (i === active) el.setAttribute("aria-current", "location");
                else el.removeAttribute("aria-current");
            });
        };

        const refresh = () => {
            measure();
            update();
        };
        measure();
        const st = ScrollTrigger.create({
            trigger: document.documentElement,
            start: 0,
            end: "max",
            onUpdate: update,
            onRefresh: refresh,
        });
        update();
        window.addEventListener("resize", refresh);
        return () => {
            st.kill();
            window.removeEventListener("resize", refresh);
        };
    }, []);

    const toggle = () => {
        const html = document.documentElement;
        if (!paused) {
            html.setAttribute("data-motion", "off");
            // Pause infinite GSAP loops (marquee, caret blinks); scroll-linked tweens keep working.
            pausedLoops.current = gsap.globalTimeline
                .getChildren(true, true, true)
                .filter((a) => a.repeat() === -1 && !a.paused());
            pausedLoops.current.forEach((a) => a.pause());
        } else {
            html.removeAttribute("data-motion");
            pausedLoops.current.forEach((a) => a.resume());
            pausedLoops.current = [];
        }
        setPaused(!paused);
    };

    const seek = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        const el = document.getElementById(id);
        if (!el || !lenis) return;
        e.preventDefault();
        lenis.scrollTo(el, {
            immediate: window.matchMedia("(prefers-reduced-motion: reduce)")
                .matches,
        });
    };

    return (
        <>
            <div
                aria-hidden="true"
                className="lg:hidden fixed top-0 inset-x-0 h-[3px] z-[51] pointer-events-none"
            >
                <div
                    ref={lineRef}
                    className="h-full w-full bg-lime origin-left scale-x-0"
                />
            </div>

            <div data-ground="ink" className="fixed z-[46] bottom-3 right-3 lg:inset-x-0 lg:right-0 lg:bottom-0 lg:flex lg:pl-[max(0px,calc((100vw-1600px)/2+clamp(16px,3vw,48px)))] lg:pr-[max(0px,calc((100vw-1600px)/2+clamp(16px,3vw,48px)))] lg:h-7 lg:items-stretch lg:bg-ink/90 lg:border-t lg:border-paper/25 text-paper font-mono text-[12px]">
                <button
                    type="button"
                    onClick={toggle}
                    aria-pressed={paused}
                    className="h-11 w-11 lg:h-7 lg:w-7 shrink-0 inline-flex items-center justify-center bg-ink text-paper border border-paper/40 lg:border-0 lg:border-r lg:border-paper/25"
                >
                    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                        {paused ? (
                            <path d="M2 1 L11 6 L2 11 Z" fill="currentColor" />
                        ) : (
                            <>
                                <rect x="2" y="1" width="3" height="10" fill="currentColor" />
                                <rect x="7" y="1" width="3" height="10" fill="currentColor" />
                            </>
                        )}
                    </svg>
                    <span className="sr-only">
                        {paused ? "Play motion" : "Pause motion"}
                    </span>
                </button>

                <nav
                    aria-label="Chapters"
                    className="hidden lg:block relative flex-1 min-w-0"
                >
                    <div ref={clipsRef} className="relative flex h-full">
                        {CHAPTERS.map((c) => (
                            <a
                                key={c.id}
                                href={`#${c.id}`}
                                data-chapter={c.id}
                                onClick={(e) => seek(e, c.id)}
                                aria-label={`${c.label}, ${baseName(c.file)}`}
                                className="group relative basis-0 min-w-[4.5rem] flex items-center px-2 border-r border-paper/25 text-graphite-ink hover:text-paper focus-visible:text-paper aria-[current=location]:text-paper aria-[current=location]:bg-paper/10"
                            >
                                <span className="whitespace-nowrap">{c.label}</span>
                                <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute bottom-full left-0 mb-1 hidden whitespace-nowrap border border-paper/25 bg-ink px-2 py-1 text-paper group-hover:block group-focus-visible:block"
                                >
                                    {baseName(c.file)}
                                </span>
                            </a>
                        ))}
                        <div
                            ref={playheadRef}
                            aria-hidden="true"
                            className="absolute top-0 bottom-0 w-0.5 bg-lime pointer-events-none"
                        />
                    </div>
                </nav>

                <span
                    ref={tcRef}
                    aria-hidden="true"
                    className="hidden lg:inline-flex w-[13ch] shrink-0 items-center justify-end px-3 tabular-nums text-paper"
                >
                    00:00:00:00
                </span>
            </div>
        </>
    );
}
