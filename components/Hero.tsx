"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { BtnGhost, BtnRec } from "./Btn";

gsap.registerPlugin(CustomEase, ScrollTrigger, useGSAP);
CustomEase.create("swissOut", "0.23,1,0.32,1");

const BRIEF_MAILTO =
    "mailto:sachinmallickff.19@gmail.com?subject=Project%20Brief%20-%20Sachin%20Dada";

// Existing work thumbnails (same files data/projects.json uses), shown as grayscale glass tiles.
const TILES = [
    { src: "/assets/images/Carousel1.jpg", label: "Reels", pos: "left-[calc(50%-290px)] top-[8%]", rot: "-7deg", d: "0s" },
    { src: "/assets/images/Carousel2.JPG", label: "Events", pos: "left-[calc(50%+150px)] top-[4%]", rot: "6deg", d: "-2s" },
    { src: "/assets/images/Carousel3.jpg", label: "Launches", pos: "left-[calc(50%-270px)] top-[48%]", rot: "5deg", d: "-4s" },
    { src: "/assets/images/Carousel5.jpg", label: "Lessons", pos: "left-[calc(50%+140px)] top-[46%]", rot: "-6deg", d: "-1s" },
];

const GLASS =
    "bg-paper/[0.07] backdrop-blur-xl border border-paper/15 rounded-2xl shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)]";

/**
 * Ink-ground Hero: centred serif headline (roman + italic), pill CTAs, a free-standing
 * black-and-white portrait ringed by glass cards and work tiles.
 */
export default function Hero() {
    const heroRef = useRef<HTMLElement>(null);
    // Hero height settles after fonts/images load; later sections' scroll triggers must re-measure.
    useEffect(() => {
        const hero = heroRef.current;
        if (!hero) return;
        const refresh = () => ScrollTrigger.refresh();
        document.fonts?.ready.then(refresh);
        const ro = new ResizeObserver(refresh);
        ro.observe(hero);
        return () => ro.disconnect();
    }, []);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.timeline({ defaults: { ease: "swissOut" } })
                    .from(".hero-kicker", { y: 10, opacity: 0, duration: 0.5 }, 0)
                    .from(".hero-line", { yPercent: 108, duration: 0.8, stagger: 0.1 }, 0.1)
                    .from([".hero-lede", ".hero-ctas"], { y: 14, opacity: 0, duration: 0.6, stagger: 0.08 }, 0.5)
                    .from(".hero-portrait", { y: 40, opacity: 0, duration: 0.9 }, 0.5)
                    .from(".hero-card, .hero-tile", { y: 24, opacity: 0, duration: 0.7, stagger: 0.07 }, 0.8)
                    .from(".hero-lines path", { opacity: 0, duration: 0.8 }, 1.1);
            });
        },
        { scope: heroRef }
    );

    return (
        <section
            ref={heroRef}
            id="hero"
            data-ground="ink"
            aria-label="Introduction"
            className="relative flex min-h-[100svh] flex-col items-center overflow-hidden bg-[var(--bg)] pt-24 text-center text-[var(--fg)] border-b border-[var(--border)]"
        >
            <div className="swiss-container relative z-[2] flex w-full flex-1 flex-col items-center pb-0">
                <p className="hero-kicker m-0 mb-5 inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.08em] text-paper">
                    <span aria-hidden="true" className="rec-dot h-2 w-2 rounded-full bg-rec shadow-[0_0_8px_2px_rgba(255,59,47,0.8)]" />
                    Open for freelance work
                </p>

                <h1 className="m-0 font-serif text-[clamp(2.75rem,6.2vw,5.75rem)] leading-[0.95] tracking-[-0.02em] text-paper">
                    <span className="sr-only">
                        Sachin Dada. I cut films and build the web. I teach web development in Odia.
                    </span>
                    <span aria-hidden="true" className="block overflow-hidden pb-[0.08em]">
                        <span className="hero-line block">I cut films and</span>
                    </span>
                    <span aria-hidden="true" className="block overflow-hidden pb-[0.12em]">
                        <span className="hero-line block italic">build the web<span className="text-rec [text-shadow:0_0_18px_rgba(255,59,47,0.85),0_0_44px_rgba(255,59,47,0.45)]">.</span></span>
                    </span>
                </h1>

                <p className="hero-lede lede mx-auto mt-4 max-w-[52ch] text-[var(--muted)]">
                    Sachidananda Mallick. Freelance video editor since 2022 and web developer, B.Tech CSE at BPUT
                    Odisha, teaching web development in Odia.
                </p>

                <div className="hero-ctas mt-6 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                    <BtnRec href={BRIEF_MAILTO} className="w-full sm:w-auto">
                        Send a project brief
                    </BtnRec>
                    <BtnGhost href="#work" className="w-full sm:w-auto">
                        See selected work
                    </BtnGhost>
                </div>

                {/* stage: portrait + glass cards + tiles */}
                <div className="relative mx-auto mt-8 flex w-full max-w-[1100px] flex-1 flex-col items-center gap-4 lg:mt-6 lg:block lg:h-[clamp(360px,56svh,540px)] lg:flex-none">
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 1100 520"
                        preserveAspectRatio="none"
                        className="hero-lines pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
                    >
                        <path d="M130 120 C 130 330, 300 380, 470 350" fill="none" stroke="rgba(255,59,47,0.75)" strokeWidth="1" vectorEffect="non-scaling-stroke" style={{ filter: "drop-shadow(0 0 4px rgba(255,59,47,0.9))" }} />
                        <path d="M970 190 C 970 360, 800 400, 640 360" fill="none" stroke="rgba(255,59,47,0.75)" strokeWidth="1" vectorEffect="non-scaling-stroke" style={{ filter: "drop-shadow(0 0 4px rgba(255,59,47,0.9))" }} />
                    </svg>

                    <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[18%] hidden h-[62%] w-[420px] -translate-x-1/2 rounded-full bg-rec/25 blur-[90px] lg:block" />

                    <div className="hero-portrait relative order-1 h-[320px] w-[260px] shrink-0 lg:absolute lg:bottom-0 lg:left-1/2 lg:h-full lg:w-auto lg:-translate-x-1/2 lg:aspect-[1200/1931]">
                        <Image
                            src="/assets/sachin-portrait.webp"
                            alt="Sachin Dada, arms crossed, wearing a plaid shirt and an event lanyard"
                            width={1200}
                            height={1931}
                            priority
                            onLoad={() => ScrollTrigger.refresh()}
                            quality={80}
                            sizes="(min-width:1024px) 320px, 260px"
                            className="pointer-events-none h-full w-full select-none object-cover object-top grayscale contrast-[1.05] [mask-image:linear-gradient(180deg,#000_78%,transparent)]"
                        />
                    </div>

                    {TILES.map((t) => (
                        <a
                            key={t.label}
                            href="#work"
                            tabIndex={-1}
                            aria-hidden="true"
                            className={`hero-tile group absolute hidden h-[104px] w-[148px] lg:block ${t.pos}`}
                        >
                            <span
                                className={`hero-float block h-full w-full overflow-hidden ${GLASS} p-1.5`}
                                style={{ "--r": t.rot, "--d": t.d } as React.CSSProperties}
                            >
                                <span className="relative block h-full w-full overflow-hidden rounded-xl">
                                    <Image
                                        src={t.src}
                                        alt=""
                                        fill
                                        sizes="148px"
                                        className="object-cover grayscale transition-transform duration-300 [@media(hover:hover)]:group-hover:scale-[1.04]"
                                    />
                                    <span className="absolute bottom-1.5 left-2 font-mono text-[10px] uppercase tracking-[0.08em] text-paper">
                                        {t.label}
                                    </span>
                                </span>
                            </span>
                        </a>
                    ))}

                    <div className="hero-card order-2 w-full max-w-[300px] lg:absolute lg:left-0 lg:top-[6%] lg:w-[250px]">
                        <div
                            className={`hero-float ${GLASS} p-5 text-left`}
                            style={{ "--r": "-4deg", "--d": "-1s" } as React.CSSProperties}
                        >
                            <p className="m-0 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">What I do</p>
                            <p className="m-0 mt-2 font-serif text-[1.65rem] leading-[1.05] text-paper">Cut. Build. Teach.</p>
                            <p className="m-0 mt-2 text-[13px] leading-[1.45] text-[var(--muted)]">
                                Reels, websites and billing systems, plus web lessons in Odia.
                            </p>
                        </div>
                    </div>

                    <div className="hero-card order-3 w-full max-w-[300px] lg:absolute lg:right-0 lg:top-[16%] lg:w-[250px]">
                        <div
                            className={`hero-float ${GLASS} p-5 text-left`}
                            style={{ "--r": "3deg", "--d": "-3s" } as React.CSSProperties}
                        >
                            <p className="m-0 font-mono text-[11px] uppercase tracking-[0.08em] text-rec [text-shadow:0_0_10px_rgba(255,59,47,0.7)]">Hackathons</p>
                            <p className="m-0 mt-2 font-serif text-[1.65rem] leading-[1.05] text-paper">
                                3rd at <span className="italic">BPUT.</span>
                            </p>
                            <p className="m-0 mt-2 text-[13px] leading-[1.45] text-[var(--muted)]">
                                Selected at Trident. 4th at the PMEC IEEE Edge AI national hackathon.
                            </p>
                        </div>
                    </div>

                    <p className="hero-card absolute bottom-6 left-0 m-0 hidden max-w-[22ch] border-t border-paper/25 pt-3 text-left font-body text-[13px] leading-[1.4] text-[var(--muted)] lg:block">
                        15+ clients served in web development and marketing.
                    </p>
                    <p className="hero-card absolute bottom-6 right-0 m-0 hidden max-w-[22ch] border-t border-paper/25 pt-3 text-right font-body text-[13px] leading-[1.4] text-[var(--muted)] lg:block">
                        Less noise.
                        <br />
                        Cleaner cuts.
                    </p>
                </div>
            </div>
        </section>
    );
}
