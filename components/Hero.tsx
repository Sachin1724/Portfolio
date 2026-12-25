"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import Image from "next/image";
import { useRef } from "react";
import { onPreloadDone, prefersReducedMotion, registerSwissMotion } from "@/lib/motion";
import CountUp from "./CountUp";
import HeroShape from "./HeroShape";
import Button from "./Button";
import RotatingWord from "./RotatingWord";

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
            // Spotlight (Aceternity, ported to GSAP): a soft glow that trails the pointer on fine pointers only.
            const panel = root.current.querySelector<HTMLElement>("[data-h='panel']");
            const glow = root.current.querySelector<HTMLElement>("[data-h='glow']");
            let off = () => {};
            if (panel && glow && window.matchMedia("(pointer: fine)").matches) {
                gsap.set(glow, { left: 0, top: 0, xPercent: 0, yPercent: 0, x: panel.offsetWidth / 2 - glow.offsetWidth / 2, y: -glow.offsetHeight / 3 });
                const x = gsap.quickTo(glow, "x", { duration: 0.6, ease: "power3" });
                const y = gsap.quickTo(glow, "y", { duration: 0.6, ease: "power3" });
                const move = (e: PointerEvent) => {
                    const r = panel.getBoundingClientRect();
                    x(e.clientX - r.left - glow.offsetWidth / 2);
                    y(e.clientY - r.top - glow.offsetHeight / 2);
                };
                panel.addEventListener("pointermove", move);
                off = () => panel.removeEventListener("pointermove", move);
            }
            const stop = onPreloadDone(() => {
                tl.play();
            });
            return () => {
                off();
                stop?.();
            };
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
                <div data-h="panel" data-ground="paper" className="relative isolate overflow-hidden rounded-b-[48px] rounded-t-[28px] bg-paper text-ink lg:rounded-b-[80px]">
                    <div
                        data-h="glow"
                        aria-hidden="true"
                        className="pointer-events-none absolute -z-10 left-1/2 top-0 size-[640px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(circle,rgba(131,215,234,0.45),transparent_62%)]"
                    />
                    <HeroShape data-h="burst" className="absolute left-6 top-6 size-10 sm:left-8 sm:top-8 sm:size-14 lg:left-12 lg:top-10 lg:size-16" />

                    <h1
                        id="hero-heading"
                        className="m-0 max-w-[24ch] px-6 pb-0 pt-20 text-left font-display sm:mx-auto sm:pt-14 sm:text-center text-[clamp(2rem,4.6vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.04em] [text-wrap:balance] lg:pt-12"
                    >
                        <span className={line}>
                            <span data-h="line" className="block">
                                I build websites, stores
                            </span>
                        </span>
                        <span className={line}>
                            <span data-h="line" className="block">
                                and{" "}
                                <span className="rounded-[0.14em] bg-[#83D7EA] px-[0.14em] text-[#16244A] [box-decoration-break:clone]">AI models</span>
                            </span>
                        </span>
                        <span className={line}>
                            <span data-h="line" className="block">
                                that bring you clients.
                            </span>
                        </span>
                    </h1>

                    <div className="grid grid-cols-1 items-end gap-6 px-6 pb-0 pt-6 lg:grid-cols-12 lg:gap-5 lg:px-12">
                        <div data-h="in" className="order-2 min-w-0 pb-6 sm:pb-2 lg:order-1 lg:col-span-3 lg:self-center lg:pb-16">
                            <p className="m-0 mb-3 inline-flex items-center gap-2 font-sans text-[13px] font-medium text-ink/75 sm:hidden">
                                <span className="status-dot" aria-hidden="true" />
                                Available for projects
                            </p>
                            <div className="max-w-[380px] rounded-[20px] border border-ink/10 bg-white/70 p-5 shadow-[0_8px_30px_rgba(22,36,74,0.06)]">
                                <p className="m-0 font-display text-[1.25rem] font-semibold leading-tight text-ink">Hi, I&apos;m Sachin.</p>
                                <p className="m-0 mt-2 font-sans text-[15px] leading-[1.55] text-ink/75">
                                    Web and AI developer from Odisha, India, building for{" "}
                                    <RotatingWord words={["healthcare", "real estate", "e-commerce", "AI products"]} className="font-semibold text-ink" />. Fast sites, Shopify stores and custom AI.
                                </p>
                                <p className="m-0 mt-4 font-sans text-[12px] font-semibold text-ink/60">Live work</p>
                                <ul className="m-0 mt-2 flex list-none flex-wrap gap-2 p-0">
                                    {[
                                        ["Skyrostore", "https://skyrostore.in"],
                                        ["Dristy Marketplace", "https://dristymarketplace.com/"],
                                        ["odia.iamsoubh.com", "https://odia.iamsoubh.com"],
                                    ].map(([label, href]) => (
                                        <li key={href}>
                                            <a
                                                href={href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex min-h-[36px] items-center rounded-full border border-ink/15 bg-white px-3 font-sans text-[13px] font-medium text-ink transition-colors hover:border-ink/40 active:bg-ink/5"
                                            >
                                                {label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="relative order-1 mx-auto flex w-full max-w-[460px] flex-col sm:h-[480px] lg:order-2 lg:col-span-6 lg:h-[min(520px,52dvh)] lg:max-w-none">
                            <div className="relative flex h-[340px] w-full items-end justify-center sm:h-full">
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
                            </div>
                            <div data-h="in" className="relative z-10 mt-4 grid grid-cols-2 gap-2 sm:absolute sm:bottom-5 sm:left-1/2 sm:mt-0 sm:flex sm:w-max sm:-translate-x-1/2 sm:flex-wrap sm:justify-center">
                                <Button size="lg" className="justify-center" href="#contact" onClick={(e) => go(e as React.MouseEvent<HTMLAnchorElement>, "contact")}>
                                    Book a call
                                </Button>
                                <Button size="lg" variant="secondary" href="#work" className="justify-center bg-paper/80 backdrop-blur-sm" onClick={(e) => go(e as React.MouseEvent<HTMLAnchorElement>, "work")}>
                                    See live work
                                </Button>
                            </div>
                        </div>

                        <div data-h="in" className="order-3 hidden pb-6 sm:block lg:col-span-3 lg:self-center lg:pb-16 lg:text-right">
                            <p className="m-0 font-index text-[clamp(3rem,6vw,5rem)] leading-none tabular-nums">
                                <CountUp to={15} suffix="+" />
                            </p>
                            <p className="m-0 mt-2 font-sans text-[15px] font-medium text-ink/75">Clients served</p>
                        </div>
                    </div>
                </div>

                <div className="m-0 mt-3 grid grid-cols-3 gap-px overflow-hidden rounded-[24px] border border-white/10 bg-white/10 text-snow">
                    {[
                        { n: <CountUp to={15} suffix="+" />, l: "Clients served", c: "sm:hidden" },
                        { n: <CountUp to={3} />, l: "Live client sites", c: "" },
                        { n: <CountUp to={4} />, l: "Hackathons entered", c: "" },
                    ].map((s) => (
                        <div key={s.l} data-h="cell" className={`flex flex-col-reverse justify-end gap-1 bg-ink px-4 py-4 sm:px-5 sm:py-5 ${s.c}`}>
                            <p className="m-0 font-sans text-[12px] font-medium leading-snug text-snow/70 sm:text-[13px]">{s.l}</p>
                            <p className="m-0 font-index text-[1.75rem] leading-none tabular-nums sm:text-[2.25rem]">{s.n}</p>
                        </div>
                    ))}
                    <div data-h="cell" className="hidden flex-col justify-between gap-1 bg-ink px-5 py-5 sm:flex">
                        <span className="status-dot" aria-hidden="true" />
                        <p className="m-0 font-sans text-[13px] font-medium text-snow/70">Available for projects</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
