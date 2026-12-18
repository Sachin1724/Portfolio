"use client";

import Asterisk from "./Asterisk";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import Image from "next/image";
import { useRef } from "react";
import { onPreloadDone, prefersReducedMotion, registerSwissMotion } from "@/lib/motion";
import CountUp from "./CountUp";
import HeroShape from "./HeroShape";
import Magnetic from "./Magnetic";

registerSwissMotion();

/**
 * A dark band holding one light panel with a big bottom radius. Centred statement, the cutout portrait in the middle,
 * short intro on the left, the client count on the right, the two actions resting on the portrait's base.
 * A proof strip sits under the panel. The entrance timeline is built paused and plays once the preloader has lifted.
 */
export default function Hero() {
    const root = useRef<HTMLElement>(null);
    const lenis = useLenis();

    useGSAP(
        () => {
            if (!root.current || prefersReducedMotion()) return;
            const tl = gsap.timeline({ defaults: { ease: "swissOut" }, paused: true });
            tl.from("[data-h='line']", { yPercent: 105, duration: 0.9, stagger: 0.09, clearProps: "transform" })
                .from("[data-h='burst']", { rotate: -90, scale: 0.6, opacity: 0, duration: 1, clearProps: "transform,opacity" }, 0.1)
                .from("[data-h='portrait']", { y: 40, opacity: 0, duration: 1, clearProps: "transform,opacity" }, 0.3)
                .from("[data-h='in']", { y: 24, opacity: 0, duration: 0.7, stagger: 0.08, clearProps: "transform,opacity" }, 0.6)
                .from("[data-h='cell']", { y: 24, opacity: 0, duration: 0.7, stagger: 0.07, clearProps: "transform,opacity" }, 0.9);
            return onPreloadDone(() => {
                tl.play();
            });
        },
        { scope: root }
    );

    const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        const target = document.getElementById(id);
        if (!target) return;
        e.preventDefault();
        if (lenis && !prefersReducedMotion()) lenis.scrollTo(target, { force: true, offset: -8 });
        else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 8 });
    };

    const line = "block overflow-hidden pb-[0.08em]";

    return (
        <section id="hero" ref={root} data-ground="ink" aria-labelledby="hero-heading" className="bg-ink px-3 pb-6 pt-20 sm:px-5 lg:px-8 lg:pt-24">
            <div className="mx-auto w-full max-w-[2400px]">
                <div className="relative overflow-hidden rounded-b-[48px] rounded-t-[28px] bg-paper text-ink lg:rounded-b-[80px]">
                    <HeroShape data-h="burst" className="absolute left-5 top-6 size-10 sm:left-8 sm:top-8 sm:size-14 lg:left-12 lg:top-10 lg:size-16" />

                    <h1
                        id="hero-heading"
                        className="mx-auto m-0 max-w-[24ch] px-6 pb-0 pt-16 text-center font-display text-[clamp(2rem,4.6vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.04em] sm:pt-14 lg:pt-12"
                    >
                        <span className={line}>
                            <span data-h="line" className="block">
                                I engineer{" "}
                                <span className="rounded-[0.14em] bg-[#83D7EA] px-[0.14em] text-[#16244A] [box-decoration-break:clone]">Web &amp; Shopify</span>
                            </span>
                        </span>
                        <span className={line}>
                            <span data-h="line" className="block">
                                platforms, Android apps
                            </span>
                        </span>
                        <span className={line}>
                            <span data-h="line" className="block">
                                and custom Windows software.
                            </span>
                        </span>
                    </h1>

                    <div className="grid grid-cols-1 items-end gap-6 px-6 pb-0 pt-6 lg:grid-cols-12 lg:gap-5 lg:px-12">
                        <div data-h="in" className="order-2 min-w-0 pb-2 lg:order-1 lg:col-span-3 lg:self-center lg:pb-16">
                            <p className="m-0 max-w-[34ch] font-sans text-[16px] leading-[1.6] text-ink/75">
                                For growing companies. I&apos;m a B.Tech CSE student in Odisha, India. I built Skyro, Dristy Marketplace, odia.iamsoubh.com and Solaris.
                            </p>
                        </div>

                        <div className="relative order-1 mx-auto flex h-[400px] w-full max-w-[460px] items-end justify-center sm:h-[480px] lg:order-2 lg:col-span-6 lg:h-[min(520px,52dvh)] lg:max-w-none">
                            <div className="pointer-events-none absolute bottom-0 aspect-square h-[88%] rounded-full bg-ink/[0.06]" aria-hidden="true" />
                            <div data-h="portrait" className="relative aspect-[1200/1931] h-full">
                                <Image
                                    src="/assets/sachin-portrait.webp"
                                    alt="Sachin Dada, arms crossed, smiling"
                                    fill
                                    priority
                                    sizes="(min-width: 1024px) 30vw, 80vw"
                                    className="select-none object-contain object-bottom"
                                />
                            </div>
                            <div data-h="in" className="absolute bottom-5 left-1/2 z-10 flex w-max -translate-x-1/2 flex-wrap justify-center gap-2">
                                <Magnetic>
                                    <a
                                        href="#packages"
                                        onClick={(e) => go(e, "packages")}
                                        className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#304B8E] px-6 font-sans text-[15px] font-semibold text-[#F0EFE0] no-underline transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98]"
                                    >
                                        Buy a package <Asterisk />
                                    </a>
                                </Magnetic>
                                <a
                                    href="#work"
                                    onClick={(e) => go(e, "work")}
                                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-ink/25 bg-paper/80 px-6 font-sans text-[15px] font-semibold text-ink no-underline backdrop-blur-sm transition-[background-color,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] fine:hover:border-ink"
                                >
                                    See shipped builds <Asterisk />
                                </a>
                            </div>
                        </div>

                        <div data-h="in" className="order-3 pb-6 lg:col-span-3 lg:self-center lg:pb-16 lg:text-right">
                            <p className="m-0 font-index text-[clamp(3rem,6vw,5rem)] leading-none tabular-nums">
                                <CountUp to={15} suffix="+" />
                            </p>
                            <p className="m-0 mt-2 font-sans text-[15px] font-medium text-ink/75">Clients served</p>
                        </div>
                    </div>
                </div>

                <div className="m-0 mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-white/10 bg-white/10 text-snow sm:grid-cols-3">
                    {[
                        { n: <CountUp to={6} />, l: "Platforms" },
                        { n: <CountUp to={3} />, l: "Hackathons entered" },
                    ].map((s) => (
                        <div key={s.l} data-h="cell" className="flex flex-col-reverse gap-1 bg-ink px-5 py-5">
                            <p className="m-0 font-sans text-[13px] font-medium text-snow/70">{s.l}</p>
                            <p className="m-0 font-index text-[2.25rem] leading-none tabular-nums">{s.n}</p>
                        </div>
                    ))}
                    <div data-h="cell" className="col-span-2 flex flex-col justify-between gap-1 bg-ink px-5 py-5 sm:col-span-1">
                        <span className="status-dot" aria-hidden="true" />
                        <p className="m-0 font-sans text-[13px] font-medium text-snow/70">Available for projects</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
