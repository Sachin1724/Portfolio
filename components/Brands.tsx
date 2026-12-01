"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { useContent } from "./ContentProvider";
import type { ClientItem } from "@/types";
import BtnArrow from "./BtnArrow";
import SectionRail from "./SectionRail";
import SectionRule from "./SectionRule";
import SplitText from "./SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Presentation only (not data): per-logo crop zoom and disc background.
const LOGO_ZOOM: Record<string, number> = {
    "/assets/images/clients/client-1.png": 1.06,
    "/assets/images/clients/client-2.png": 1.04,
    "/assets/images/clients/client-3.png": 1.07,
    "/assets/images/clients/client-4.png": 1.06,
    "/assets/images/clients/client-5.png": 1.04,
    "/assets/images/clients/client-6.png": 1.12,
    "/assets/images/clients/client-7-mark.png": 1.02,
};

const LOGO_BG: Record<string, string> = {
    "/assets/images/clients/client-7-mark.png": "#fff",
};


const CARD_CLASS =
    "brand-row credit-card relative block border-t border-[color-mix(in_srgb,var(--fg)_22%,transparent)] pt-6 pb-8 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--focus)]";

function CardBody({ item }: { item: ClientItem }) {
    return (
        <>
            <p className="brand-credit font-mono text-[12px] uppercase leading-none m-0 mb-4">
                {item.credit}
            </p>
            <h3 className="brand-wordmark font-display uppercase leading-[0.95] [overflow-wrap:anywhere] m-0">
                <SplitText
                    tag="span"
                    text={item.name}
                    textAlign="left"
                    splitType="chars"
                    effect="rise"
                    mask
                    duration={0.7}
                    delay={20}
                    threshold={0.1}
                    className="block"
                />
            </h3>
            <p className="brand-scope credit-fade font-body text-[16px] leading-[1.45] max-w-[46ch] mt-4 mb-0">
                {item.scope}
            </p>
            {item.url ? (
                <span className="credit-fade inline-flex items-center gap-2 font-body text-[15px] font-medium leading-none mt-4">
                    <span>Visit site</span>
                    <BtnArrow />
                </span>
            ) : null}
        </>
    );
}

function TitleCard({ item }: { item: ClientItem }) {
    return (
        <li className="credit-card-wrap min-w-0">
            {item.url ? (
                <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.name}, opens ${new URL(item.url).host} in a new tab`}
                    className={CARD_CLASS}
                >
                    <CardBody item={item} />
                </a>
            ) : (
                <div className={CARD_CLASS}>
                    <CardBody item={item} />
                </div>
            )}
        </li>
    );
}

function CreditRows({ keyPrefix, rows }: { keyPrefix: string; rows: ClientItem[] }) {
    return (
        <>
            {rows.map((client) => (
                <li
                    key={`${keyPrefix}-${client.name}`}
                    className="brand-item credit-row flex shrink-0 items-center gap-4 pr-10 sm:pr-16"
                >
                    {client.logo ? (
                        <div
                            className="brand-disc shrink-0"
                            style={
                                {
                                    backgroundColor: LOGO_BG[client.logo],
                                    "--logo-zoom": LOGO_ZOOM[client.logo] ?? 1.06,
                                } as CSSProperties
                            }
                        >
                            <img
                                src={client.logo}
                                alt=""
                                width={64}
                                height={64}
                                loading="lazy"
                                decoding="async"
                                draggable={false}
                                className="pointer-events-none select-none"
                            />
                        </div>
                    ) : null}
                    <span className="flex flex-col gap-1.5 whitespace-nowrap">
                        <span className="font-display text-[22px] sm:text-[28px] uppercase leading-none text-[var(--fg)]">
                            {client.name}
                        </span>
                        <span className="font-mono text-[11px] sm:text-[12px] uppercase leading-tight text-[var(--muted)]">
                            {client.credit}
                        </span>
                    </span>
                </li>
            ))}
        </>
    );
}

function CardGroup({ label, dot, items }: { label: string; dot?: boolean; items: ClientItem[] }) {
    return (
        <div className="min-w-0">
            <p className="flex items-center gap-2 font-mono text-[12px] uppercase leading-none text-[var(--muted)] m-0 mb-4">
                {dot ? (
                    <span
                        aria-hidden="true"
                        className="rec-dot inline-block w-2 h-2 rounded-full bg-[var(--rec)]"
                    />
                ) : null}
                {label}
            </p>
            <ul className={`m-0 p-0 list-none ${items.length > 1 ? "grid grid-cols-1 lg:grid-cols-2 gap-12" : ""}`}>
                {items.map((item) => (
                    <TitleCard key={item.name} item={item} />
                ))}
            </ul>
        </div>
    );
}

/**
 * Ink-ground "opening credits": title cards for the build clients, then an
 * end-credits crawl of the logo clients. All data comes from CLIENTS.
 */
export default function Brands() {
    const { clients: CLIENTS } = useContent();
    const TITLE_CARDS = CLIENTS.filter((c) => c.scope);
    const NOW_CARDS = TITLE_CARDS.filter((c) => c.status === "now");
    const PAST_CARDS = TITLE_CARDS.filter((c) => c.status === "past");
    const CRAWL_ROWS = CLIENTS.filter((c) => !c.scope);
    const sectionRef = useRef<HTMLElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const loopRef = useRef<gsap.core.Tween | null>(null);
    const touchTimerRef = useRef<number | null>(null);
    const crawlRef = useRef({
        buttonPaused: false,
        hovered: false,
        focusWithin: false,
        touching: false,
        inView: false,
    });

    const [buttonPaused, setButtonPaused] = useState(false);

    const lenis = useLenis();
    const lenisRef = useRef(lenis);
    lenisRef.current = lenis;

    useEffect(() => {
        crawlRef.current.buttonPaused = buttonPaused;
    }, [buttonPaused]);

    useEffect(() => {
        return () => {
            if (touchTimerRef.current !== null) window.clearTimeout(touchTimerRef.current);
        };
    }, []);

    useGSAP(
        () => {
            const section = sectionRef.current;
            const track = trackRef.current;
            if (!section || !track) return;

            const mm = gsap.matchMedia();

            mm.add("(prefers-reduced-motion: no-preference)", () => {
                if (document.documentElement.getAttribute("data-motion") === "off") return;

                // Title cards cut in one after another, with a 40ms slate flash.
                const cards = gsap.utils.toArray<HTMLElement>(".credit-card-wrap", section);
                if (cards.length) {
                    gsap.set(cards, { autoAlpha: 0 });
                    gsap.set(gsap.utils.toArray<HTMLElement>(".credit-fade", section), { opacity: 0, y: 12 });
                    const tl = gsap.timeline({
                        scrollTrigger: { trigger: ".credit-cards", start: "top 75%", once: true },
                    });
                    cards.forEach((card, i) => {
                        const t = i * 0.4;
                        tl.set(card, { autoAlpha: 0.12 }, t).set(card, { autoAlpha: 1 }, t + 0.04);
                        const own = card.querySelectorAll(".credit-fade");
                        if (own.length) {
                            tl.to(own, { opacity: 1, y: 0, duration: 0.6, ease: "power4.out" }, t + 0.25);
                        }
                    });
                }

                // End-credits crawl: rows fade in once, then the loop starts.
                const loop = gsap.fromTo(
                    track,
                    { xPercent: 0 },
                    { xPercent: -50, duration: 36, ease: "none", repeat: -1, paused: true }
                );
                loopRef.current = loop;

                const rows = gsap.utils.toArray<HTMLElement>(".credit-row", track);
                gsap.set(rows, { opacity: 0 });
                gsap.to(rows, {
                    opacity: 1,
                    duration: 0.7,
                    stagger: (i) => (i % CRAWL_ROWS.length) * 0.05,
                    scrollTrigger: { trigger: ".credit-crawl", start: "top 85%", once: true },
                    onComplete: () => {
                        loop.play();
                    },
                });

                ScrollTrigger.create({
                    trigger: ".credit-crawl",
                    start: "top bottom",
                    end: "bottom top",
                    onToggle: (self) => {
                        crawlRef.current.inView = self.isActive;
                    },
                    onRefresh: (self) => {
                        crawlRef.current.inView = self.isActive;
                    },
                });

                let ts = 1;
                const onTick = () => {
                    if (loop.paused()) return;
                    const s = crawlRef.current;
                    const paused = s.buttonPaused || s.hovered || s.focusWithin || s.touching || !s.inView;
                    if (paused && ts === 0 && loop.timeScale() === 0) return;
                    const velocity = Math.abs(lenisRef.current?.velocity ?? 0);
                    const target = paused ? 0 : 1 + Math.min(velocity * 0.06, 2.5);
                    ts += (target - ts) * 0.08;
                    if (paused && ts < 0.001) ts = 0;
                    loop.timeScale(ts);
                };
                gsap.ticker.add(onTick);

                return () => {
                    gsap.ticker.remove(onTick);
                    if (loopRef.current === loop) loopRef.current = null;
                };
            });
        },
        { scope: sectionRef }
    );

    const onEnter = (e: React.PointerEvent) => {
        if (e.pointerType !== "touch") crawlRef.current.hovered = true;
    };
    const onLeave = (e: React.PointerEvent) => {
        if (e.pointerType !== "touch") crawlRef.current.hovered = false;
    };
    const onFocus = (e: React.FocusEvent) => {
        try {
            if (e.target instanceof HTMLElement && e.target.matches(":focus-visible")) {
                crawlRef.current.focusWithin = true;
            }
        } catch {
            crawlRef.current.focusWithin = true;
        }
    };
    const onBlur = (e: React.FocusEvent<HTMLDivElement>) => {
        if (!e.currentTarget.contains(e.relatedTarget)) crawlRef.current.focusWithin = false;
    };
    const onTouchDown = (e: React.PointerEvent) => {
        if (e.pointerType !== "touch") return;
        if (touchTimerRef.current !== null) window.clearTimeout(touchTimerRef.current);
        touchTimerRef.current = null;
        crawlRef.current.touching = true;
    };
    const onTouchUp = (e: React.PointerEvent) => {
        if (e.pointerType !== "touch") return;
        if (touchTimerRef.current !== null) window.clearTimeout(touchTimerRef.current);
        touchTimerRef.current = window.setTimeout(() => {
            crawlRef.current.touching = false;
            touchTimerRef.current = null;
        }, 1200);
    };

    return (
        <section
            ref={sectionRef}
            id="brands"
            data-ground="ink"
            aria-labelledby="brands-heading"
            className="relative bg-[var(--bg)] text-[var(--fg)] overflow-hidden"
        >
            <div className="swiss-container py-16 lg:py-28">
                <div className="swiss-grid items-start">
                    <SectionRail index="02" label="Credits" inverted />

                    <div className="swiss-content min-w-0">
                        <p className="font-mono text-[12px] uppercase leading-none text-[var(--muted)] m-0 mb-4">
                            In association with
                        </p>
                        <div id="brands-heading" tabIndex={-1}>
                            <SplitText
                                tag="h2"
                                text="BRANDS I WORK WITH"
                                textAlign="left"
                                splitType="chars"
                                effect="rise"
                                mask
                                duration={0.9}
                                delay={22}
                                threshold={0.2}
                                rootMargin="-40px"
                                className="display-mask font-display uppercase text-paper text-[clamp(2.625rem,5.6vw,5.125rem)] leading-[0.96] tracking-[0.01em] md:whitespace-nowrap block pb-[0.14em]"
                            />
                        </div>

                        <p className="lede [overflow-wrap:anywhere]">
                            Brands I have made videos, websites and systems for.
                        </p>

                        <div className="credit-cards mt-12 lg:mt-16 flex flex-col gap-12">
                            <CardGroup label="Now showing" dot items={NOW_CARDS} />
                            <CardGroup label="Previously" items={PAST_CARDS} />
                        </div>

                        <div
                            className="credit-crawl mt-16 lg:mt-24"
                            onPointerEnter={onEnter}
                            onPointerLeave={onLeave}
                            onFocus={onFocus}
                            onBlur={onBlur}
                        >
                            <div className="flex justify-between items-center gap-4 pb-4">
                                <h3
                                    id="brands-also-worked-heading"
                                    className="font-body text-[16px] font-medium text-[var(--fg)] m-0"
                                >
                                    Also worked with
                                </h3>

                                <button
                                    type="button"
                                    aria-pressed={buttonPaused}
                                    onClick={() => setButtonPaused((p) => !p)}
                                    className="credit-pause btn btn-secondary btn-sm min-h-[44px] min-w-[44px]"
                                >
                                    <span
                                        aria-hidden="true"
                                        className={`inline-block w-1.5 h-1.5 ${
                                            buttonPaused ? "border border-current" : "bg-current"
                                        }`}
                                    />
                                    <span>{buttonPaused ? "Play credits" : "Pause credits"}</span>
                                </button>
                            </div>

                            <div
                                className="credit-window py-4"
                                onPointerDown={onTouchDown}
                                onPointerUp={onTouchUp}
                                onPointerCancel={onTouchUp}
                            >
                                <div ref={trackRef} className="credit-track flex w-max">
                                    <ul
                                        aria-labelledby="brands-also-worked-heading"
                                        className="credit-list m-0 flex p-0 list-none"
                                    >
                                        <CreditRows keyPrefix="list" rows={CRAWL_ROWS} />
                                    </ul>
                                    <ul
                                        aria-hidden="true"
                                        ref={(el) => {
                                            el?.setAttribute("inert", "");
                                        }}
                                        className="credit-clone m-0 flex p-0 list-none"
                                    >
                                        <CreditRows keyPrefix="clone" rows={CRAWL_ROWS} />
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="swiss-container">
                <SectionRule ground="ink" />
            </div>
        </section>
    );
}
