"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { openCallRequest } from "@/lib/booking";
import { finePointer, prefersReducedMotion, registerSwissMotion } from "@/lib/motion";
import { BtnLabel } from "./Btn";
import { useContent } from "./ContentProvider";
import KeycapsScene from "./KeycapsScene";
import Magnetic from "./Magnetic";
import ScrambleText from "./ScrambleText";
import SplitText from "./SplitText";

registerSwissMotion();

// Stage layout at lg+ (percent of the 1100px stage), one entry per tile in DEV_PROJECTS order.
// The Skyro client logo (transparent PNG) stands in as its tile image.
const TILE_IMAGES: Record<string, string> = { skyro: "/assets/images/clients/skyro-logo.png" };

const TILE_POS = [
    { cls: "lg:left-[3.6%] lg:top-[3%]", rot: -6, phase: 0, depth: 14, dir: -1 },
    { cls: "lg:left-[19%] lg:top-[47%]", rot: 4, phase: 1.7, depth: 16, dir: -1 },
    { cls: "lg:left-[84.5%] lg:top-[8%]", rot: 5, phase: 3.1, depth: 12, dir: 1 },
    { cls: "lg:left-[65%] lg:top-[50%]", rot: -4, phase: 4.6, depth: 18, dir: 1 },
];

function formatIstTime(): string {
    return new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    }).format(new Date());
}

/**
 * Centred hero: headline, lede, CTAs, then a stage with the portrait, four real project tiles,
 * the 3D keycaps and two info cards. Idle float, cursor depth and scroll spread run in one rAF
 * loop that sleeps off-screen; reduced motion leaves everything static and visible.
 */
export default function Hero() {
    const heroRef = useRef<HTMLElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const { projects } = useContent();
    const tiles = projects.DEV_PROJECTS.slice(0, 4);
    const [istTime, setIstTime] = useState<string | null>(null);
    const [wide, setWide] = useState(false);

    useEffect(() => {
        const update = () => setIstTime(formatIstTime());
        update();
        let intervalId: number | null = null;
        const timeoutId = window.setTimeout(() => {
            update();
            intervalId = window.setInterval(update, 60_000);
        }, 60_000 - (Date.now() % 60_000) + 50);
        return () => {
            window.clearTimeout(timeoutId);
            if (intervalId !== null) window.clearInterval(intervalId);
        };
    }, []);

    // Keycaps only exist on lg+, so three.js never loads on phones.
    useEffect(() => {
        const mq = window.matchMedia("(min-width: 1024px)");
        const sync = () => setWide(mq.matches);
        sync();
        mq.addEventListener("change", sync);
        return () => mq.removeEventListener("change", sync);
    }, []);

    useGSAP(
        () => {
            const hero = heroRef.current;
            const stage = stageRef.current;
            if (!hero || !stage || prefersReducedMotion()) return;

            // Load: lede and CTAs, portrait clip reveal, tiles and cards, connector lines.
            const tl = gsap.timeline({ defaults: { ease: "swissOut" } });
            tl.set(".hero-outline", { opacity: 0 }, 0).from(".hero-fade", { y: 14, opacity: 0, duration: 0.6, stagger: 0.08, clearProps: "transform,opacity" }, 0.45)
                .from(
                    ".hero-portrait",
                    { clipPath: "inset(100% 0% 0% 0%)", duration: 1.1, ease: "swissInOut", clearProps: "clipPath" },
                    0.5
                )
                .from(".hero-portrait img", { scale: 1.08, duration: 1.1, ease: "swissInOut", clearProps: "transform" }, 0.5)
                .from(".hero-item", { y: 24, opacity: 0, duration: 0.7, stagger: 0.07, clearProps: "transform,opacity" }, 0.9)
                .add(() => {
                    gsap.utils.toArray<HTMLElement>(".hero-outline", hero).forEach((el, i) => {
                        gsap.fromTo(
                            el,
                            { opacity: 0, rotation: 0, x: 0, y: 0 },
                            {
                                opacity: 1,
                                rotation: Number(el.dataset.rot),
                                x: Number(el.dataset.x),
                                y: Number(el.dataset.y),
                                duration: 0.6,
                                delay: i * 0.08,
                                ease: "swissOut",
                            }
                        );
                    });
                }, 1.6)
                .fromTo(
                    ".hero-path",
                    { strokeDashoffset: 1 },
                    { strokeDashoffset: 0, duration: 0.9, stagger: 0.15, ease: "swissInOut", clearProps: "strokeDashoffset" },
                    1.5
                );

            // Idle float, cursor depth and scroll spread (lg+, one loop, sleeps off-screen).
            const mm = gsap.matchMedia();
            mm.add("(min-width: 1024px)", () => {
                const fx = Array.from(stage.querySelectorAll<HTMLElement>("[data-fx]")).map((el) => ({
                    el,
                    depth: Number(el.dataset.depth ?? 0),
                    phase: Number(el.dataset.phase ?? 0),
                    dir: Number(el.dataset.dir ?? 0),
                    amp: 2 + (Number(el.dataset.phase ?? 0) % 2),
                }));
                const fine = finePointer();
                const mouse = { x: 0, y: 0, cx: 0, cy: 0 };
                let progress = 0;
                let raf = 0;
                let visible = true;

                const measure = () => {
                    progress = Math.max(0, Math.min(1, window.scrollY / Math.max(1, hero.offsetHeight)));
                };
                const frame = (now: number) => {
                    raf = requestAnimationFrame(frame);
                    mouse.cx += (mouse.x - mouse.cx) * 0.08;
                    mouse.cy += (mouse.y - mouse.cy) * 0.08;
                    const t = now / 1000;
                    for (const c of fx) {
                        const x = Math.cos(t * 0.7 + c.phase) * c.amp * 0.6 + mouse.cx * c.depth + c.dir * progress * 28;
                        const y = Math.sin(t * 0.9 + c.phase) * c.amp + mouse.cy * c.depth * 0.7;
                        c.el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
                    }
                    // the stage drifts up at 0.9x of the scroll speed
                    stage.style.transform = `translate3d(0, ${(window.scrollY * 0.1).toFixed(1)}px, 0)`;
                };
                const start = () => {
                    if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
                };
                const stop = () => {
                    cancelAnimationFrame(raf);
                    raf = 0;
                };
                const onMove = (e: PointerEvent) => {
                    if (e.pointerType === "touch") return;
                    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
                    mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
                };
                const io = new IntersectionObserver(([entry]) => {
                    visible = entry.isIntersecting;
                    if (visible) {
                        measure();
                        start();
                    } else stop();
                });
                const onVis = () => (document.hidden ? stop() : start());

                io.observe(hero);
                measure();
                window.addEventListener("scroll", measure, { passive: true });
                document.addEventListener("visibilitychange", onVis);
                if (fine) hero.addEventListener("pointermove", onMove);
                start();

                return () => {
                    stop();
                    io.disconnect();
                    window.removeEventListener("scroll", measure);
                    document.removeEventListener("visibilitychange", onVis);
                    hero.removeEventListener("pointermove", onMove);
                    fx.forEach((c) => (c.el.style.transform = ""));
                    stage.style.transform = "";
                };
            });

            return () => {
                tl.kill();
                mm.revert();
            };
        },
        { scope: heroRef, dependencies: [tiles.length] }
    );

    return (
        <section
            ref={heroRef}
            id="hero"
            aria-label="Introduction"
            className="overflow-hidden border-b border-rule bg-bg text-fg"
        >
            <div className="swiss-container flex flex-col items-center pt-10 text-center sm:pt-14 lg:pt-14">
                <p className="m-0 mb-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[12px] tracking-[0.02em] text-muted sm:text-[13px]">
                    <ScrambleText text="Independent developer and product builder, Odisha, India" trigger="load" delay={150} />
                    {istTime ? (
                        <>
                            <span aria-hidden="true" className="text-hair">
                                /
                            </span>
                            <span className="tabular-nums">Local time {istTime} IST</span>
                        </>
                    ) : null}
                </p>

                <div className="mx-auto w-full max-w-[1120px]">
                    <SplitText
                        tag="h1"
                        text="I build *fast* websites, online stores and web apps for businesses that need them to work."
                        textAlign="center"
                        splitType="lines"
                        mask
                        trigger="load"
                        from={{ yPercent: 105 }}
                        to={{ yPercent: 0 }}
                        duration={0.6}
                        delay={60}
                        ease="swissOut"
                        className="block w-full font-display text-[clamp(2.25rem,5.3vw,5rem)] leading-[0.92] tracking-[-0.02em] text-fg"
                    />
                </div>

                <p className="hero-fade lede mx-auto max-w-[58ch]">
                    I&apos;m Sachidananda Mallick. I design and ship production sites with Next.js,
                    TypeScript and Node.js, from the first sketch to the deploy. 10+ client projects so
                    far.
                </p>

                <div className="hero-fade mt-7 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                    <Magnetic className="w-full sm:w-auto">
                        <a href="#contact" className="btn btn-primary w-full justify-center sm:w-auto">
                            <BtnLabel>Tell me what you&apos;re building</BtnLabel>
                        </a>
                    </Magnetic>
                    <button
                        type="button"
                        onClick={() => openCallRequest()}
                        className="btn btn-secondary w-full justify-center sm:w-auto"
                    >
                        <BtnLabel>Request a call</BtnLabel>
                    </button>
                </div>

                <div
                    ref={stageRef}
                    className="relative mx-auto mt-10 flex w-full max-w-[1100px] flex-col items-center gap-5 lg:mt-8 lg:block lg:h-[clamp(380px,56svh,560px)] lg:flex-none"
                >
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 1100 520"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
                    >
                        <path
                            className="hero-path"
                            pathLength={1}
                            strokeDasharray={1}
                            d="M130 150 C 130 300, 280 300, 410 290"
                            fill="none"
                            stroke="var(--rule)"
                            strokeWidth="1"
                            vectorEffect="non-scaling-stroke"
                        />
                        <path
                            className="hero-path"
                            pathLength={1}
                            strokeDasharray={1}
                            d="M980 160 C 980 300, 840 300, 690 280"
                            fill="none"
                            stroke="var(--accent)"
                            strokeWidth="1"
                            vectorEffect="non-scaling-stroke"
                        />
                    </svg>

                    <div className="hero-portrait order-1 flex w-full justify-center lg:absolute lg:inset-y-0 lg:left-0 lg:w-full">
                        <div className="relative h-[320px] shrink-0 aspect-[1200/1931] lg:h-full">
                            <svg width="0" height="0" aria-hidden="true" className="absolute">
                                {[
                                    ["rule", "var(--rule)"],
                                    ["accent", "var(--accent)"],
                                ].map(([id, color]) => (
                                    <filter key={id} id={`subject-outline-${id}`} x="-15%" y="-10%" width="130%" height="120%" colorInterpolationFilters="sRGB" style={{ color }}>
                                        <feMorphology in="SourceAlpha" operator="dilate" radius="5" result="d" />
                                        <feGaussianBlur in="d" stdDeviation="0.4" result="db" />
                                        <feComposite in="db" in2="SourceAlpha" operator="out" result="ring" />
                                        <feFlood floodColor="currentColor" />
                                        <feComposite in2="ring" operator="in" />
                                    </filter>
                                ))}
                            </svg>
                            {[
                                { id: "rule", rot: -2, x: -12, y: -12, depth: 11, phase: 1.1, cls: "hidden lg:block" },
                                { id: "accent", rot: 2, x: 12, y: 12, depth: -9, phase: 2.6, cls: "" },
                            ].map((f) => (
                                <div
                                    key={f.id}
                                    data-fx
                                    data-depth={f.depth}
                                    data-phase={f.phase}
                                    data-dir="0"
                                    aria-hidden="true"
                                    className={`pointer-events-none absolute inset-0 ${f.cls}`}
                                >
                                    <div
                                        className="hero-outline h-full w-full"
                                        data-rot={f.rot}
                                        data-x={f.x}
                                        data-y={f.y}
                                        style={{ transformOrigin: "50% 40%", transform: `translate(${f.x}px, ${f.y}px) rotate(${f.rot}deg)` }}
                                    >
                                        <Image
                                            src="/assets/sachin-portrait.webp"
                                            alt=""
                                            width={1200}
                                            height={1931}
                                            quality={80}
                                            sizes="(min-width: 1024px) 320px, 200px"
                                            loading="eager"
                                            fetchPriority="low"
                                            className="pointer-events-none h-full w-full select-none object-cover object-top"
                                            style={{ filter: `url(#subject-outline-${f.id})` }}
                                        />
                                    </div>
                                </div>
                            ))}
                            <div data-fx data-depth="5" data-phase="0.4" data-dir="0" className="relative h-full w-full">
                            <Image
                                src="/assets/sachin-portrait.webp"
                                alt="Sachidananda Mallick, arms crossed, in a plaid shirt"
                                width={1200}
                                height={1931}
                                priority
                                quality={80}
                                sizes="(min-width: 1024px) 320px, 200px"
                                className="pointer-events-none h-full w-full select-none object-cover object-top [mask-image:linear-gradient(180deg,#000_78%,transparent)]"
                            />
                            </div>
                        </div>
                    </div>

                    <div className="order-2 grid w-full grid-cols-2 gap-3 lg:contents">
                        {tiles.map((p, i) => {
                            const pos = TILE_POS[i];
                            const href = p.live_url ?? "#work";
                            const external = Boolean(p.live_url);
                            const img = p.image ?? TILE_IMAGES[p.id];
                            const logo = !p.image && Boolean(img);
                            return (
                                <div
                                    key={p.id}
                                    className={`hero-item relative min-w-0 lg:absolute lg:w-[170px] ${pos.cls}`}
                                >
                                    <div data-fx data-depth={pos.depth} data-phase={pos.phase} data-dir={pos.dir}>
                                        <a
                                            href={href}
                                            aria-label={`${p.title}, ${p.type}`}
                                            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                            style={{ ["--rot" as string]: `${pos.rot}deg` }}
                                            className="hero-tile group block overflow-hidden rounded-[14px] border border-rule bg-surface text-left no-underline"
                                        >
                                            <span
                                                className={`relative block aspect-[16/10] overflow-hidden ${
                                                    logo ? "bg-[#111111]" : "bg-surface-2"
                                                }`}
                                            >
                                                {img ? (
                                                    <Image
                                                        src={img}
                                                        alt=""
                                                        fill
                                                        sizes="(min-width: 1024px) 170px, 45vw"
                                                        className={logo ? "object-contain p-[12%]" : "object-cover"}
                                                    />
                                                ) : null}
                                            </span>
                                            <span className="block min-h-[44px] border-t border-rule px-2.5 py-2 font-mono text-[11px] leading-[1.35] tracking-[0.02em]">
                                                <span className="link-underline text-fg">
                                                    {p.type}
                                                    {external ? " ↗" : ""}
                                                </span>
                                            </span>
                                        </a>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {wide ? (
                        <div className="hero-item pointer-events-none absolute left-[61%] top-[-4%] hidden w-[230px] lg:block">
                            <div data-fx data-depth="26" data-phase="2.2" data-dir="1" className="pointer-events-auto">
                                <KeycapsScene />
                            </div>
                        </div>
                    ) : null}

                    <div className="order-3 grid w-full grid-cols-1 gap-3 text-left sm:grid-cols-2 lg:contents">
                        <div className="hero-item rounded-[14px] border border-hair bg-surface p-4 lg:absolute lg:bottom-0 lg:left-0 lg:w-[230px]">
                            <p className="m-0 font-mono text-[11px] uppercase tracking-[0.02em] text-muted">
                                NOW BUILDING
                            </p>
                            <p className="m-0 mt-1.5 font-mono text-[13px] text-fg">Skyro Private Limited</p>
                        </div>
                        <div className="hero-item rounded-[14px] border border-hair bg-surface p-4 lg:absolute lg:bottom-0 lg:right-0 lg:w-[230px]">
                            <p className="m-0 font-mono text-[11px] uppercase tracking-[0.02em] text-muted">
                                HACKATHONS
                            </p>
                            <p className="m-0 mt-1.5 font-mono text-[13px] leading-[1.4] text-fg">
                                3rd at BPUT, 4th at PMEC IEEE Edge AI
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
