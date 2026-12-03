"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { registerSwissMotion } from "@/lib/motion";
import { BtnLabel } from "./Btn";
import { useContent } from "./ContentProvider";
import SectionRail from "./SectionRail";
import SplitText from "./SplitText";

registerSwissMotion();
gsap.registerPlugin(CustomEase);
CustomEase.create("swissOut", "0.23,1,0.32,1");

const DECK_MQ = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
const pad = (n: number) => String(n).padStart(2, "0");

interface Visual {
    src: string;
    alt: string;
    url?: string;
    proof: string;
    href?: string;
    logo?: boolean;
}

/** Real visual and proof line per build type, keyed by scope (owner confirmed all four are true). */
const VISUALS: Record<string, Visual> = {
    landing: { src: "/assets/images/work/odia-iamsoubh.jpg", alt: "Screenshot of odia.iamsoubh.com, a landing page I built", url: "odia.iamsoubh.com", proof: "odia.iamsoubh.com", href: "https://odia.iamsoubh.com" },
    business: { src: "/assets/images/work/portfolio.jpg", alt: "Screenshot of iamsachindada.com, this site, which has its own admin editor", url: "iamsachindada.com", proof: "this site, with its own /admin editor" },
    commerce: { src: "/assets/images/clients/skyro-logo.png", alt: "Skyro Private Limited logo", proof: "Skyro Private Limited", logo: true },
    app: { src: "/assets/images/work/dristy.jpg", alt: "Screenshot of dristymarketplace.com, a marketplace I built", url: "dristymarketplace.com", proof: "dristymarketplace.com", href: "https://dristymarketplace.com" },
};

/** One-line mono chips of the real stack behind each build type, keyed by scope. */
const CODE_CHIPS: Record<string, string> = {
    landing: "next build && vercel deploy",
    business: 'revalidatePath("/")',
    commerce: "POST /api/orders",
    app: "GET /api/orders (role: admin)",
};

/**
 * 03 / SERVICES: two-column pinned deck from content.packages.
 * Desktop: the section pins; heading + readout stay left, cards slide over each other on the right.
 * Mobile: CSS sticky stacking. Reduced motion: plain list.
 * Selecting a scope sets location.hash to #contact and dispatches CustomEvent("scope:select").
 */
export default function Services() {
    const { packages: PACKAGES } = useContent();
    const lenis = useLenis();
    const deckRef = useRef<HTMLDivElement>(null);
    const stRef = useRef<ScrollTrigger | null>(null);
    const lenisRef = useRef(lenis);
    lenisRef.current = lenis;
    const [active, setActive] = useState(0);
    const activeRef = useRef(0);
    const count = PACKAGES.length;

    /** Scroll the pinned deck so card i is the active one (desktop deck only). */
    const goTo = (i: number, immediate = false) => {
        const st = stRef.current;
        if (!st) return;
        const y = st.start + (i / Math.max(count - 1, 1)) * (st.end - st.start);
        if (lenisRef.current) lenisRef.current.scrollTo(y, { immediate });
        else window.scrollTo({ top: y });
    };
    const focusCard = (i: number) => {
        if (!stRef.current || i === activeRef.current) return;
        goTo(i, true);
        // the browser's own focus scroll runs after this handler; correct it next frame
        requestAnimationFrame(() => goTo(i, true));
    };

    // Nav panel: window event "services:goto" with detail = card index.
    useEffect(() => {
        const onGoto = (e: Event) => {
            const i = Number((e as CustomEvent<number>).detail);
            if (stRef.current) goTo(i);
            else {
                const el = deckRef.current?.querySelectorAll(".deck-card")[i];
                if (el) lenisRef.current ? lenisRef.current.scrollTo(el as HTMLElement) : (el as HTMLElement).scrollIntoView();
            }
        };
        window.addEventListener("services:goto", onGoto);
        return () => window.removeEventListener("services:goto", onGoto);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [count]);

    useGSAP(
        () => {
            const root = deckRef.current;
            if (!root || count < 2) return;
            const mm = gsap.matchMedia();
            mm.add(DECK_MQ, () => {
                const cards = gsap.utils.toArray<HTMLElement>(".deck-card", root);
                const bodies = cards.map((c) => c.querySelector<HTMLElement>(".deck-body")!);
                const imgs = cards.map((c) => c.querySelector<HTMLElement>(".deck-shot:not(.deck-shot-logo) .deck-shot-img img"));
                gsap.set(cards.slice(1), { yPercent: 100 });
                imgs.forEach((im) => im && gsap.set(im, { scale: 1.12 }));
                root.dataset.ready = "true";
                const tl = gsap.timeline({ defaults: { ease: "none" } });
                for (let k = 0; k < count - 1; k++) {
                    tl.fromTo(cards[k + 1], { yPercent: 100 }, { yPercent: 0, duration: 1 }, k);
                    for (let j = 0; j <= k; j++) {
                        const d = k + 1 - j;
                        tl.to(cards[j], { scale: 0.95 - 0.02 * (d - 1), y: -14 * d, duration: 1 }, k);
                    }
                    tl.to(bodies[k], { opacity: 0.5, duration: 1 }, k);
                }
                // slow inner parallax: -4%..4% across each card's own segment
                imgs.forEach((im, k) => {
                    if (!im) return;
                    const from = Math.max(k - 1, 0);
                    const to = Math.min(k + 1, count - 1);
                    tl.fromTo(im, { yPercent: k === 0 ? 0 : -4 }, { yPercent: k === count - 1 ? 0 : 4, duration: to - from }, from);
                });
                const st = ScrollTrigger.create({
                    trigger: root.querySelector(".deck-pin"),
                    start: "top top",
                    end: () => `+=${(count - 1) * window.innerHeight}`,
                    pin: true,
                    pinSpacing: true,
                    scrub: true,
                    animation: tl,
                    invalidateOnRefresh: true,
                    snap: {
                        snapTo: 1 / (count - 1),
                        duration: { min: 0.25, max: 0.4 },
                        ease: "power1.inOut",
                    },
                    onUpdate: (self) => {
                        const idx = Math.round(self.progress * (count - 1));
                        if (idx !== activeRef.current) {
                            activeRef.current = idx;
                            setActive(idx);
                        }
                    },
                });
                stRef.current = st;
                const refresh = () => ScrollTrigger.refresh();
                document.fonts?.ready.then(refresh);
                window.addEventListener("load", refresh);
                return () => {
                    window.removeEventListener("load", refresh);
                    stRef.current = null;
                    delete root.dataset.ready;
                    st.kill();
                    tl.kill();
                    activeRef.current = 0;
                    setActive(0);
                };
            });
            return () => mm.revert();
        },
        { scope: deckRef, dependencies: [count] }
    );

    const handleScopeSelect = (emailSubject: string) => {
        window.dispatchEvent(
            new CustomEvent("scope:select", { detail: emailSubject })
        );
        window.location.hash = "#contact";

        const contactEl = document.getElementById("contact");
        if (!contactEl) return;
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        const landed = () =>
            window.dispatchEvent(new CustomEvent("scope:landed"));
        if (lenis && !reduceMotion) {
            lenis.scrollTo(contactEl, { onComplete: landed });
        } else {
            landed();
        }
    };

    return (
        <section
            id="services"
            aria-labelledby="services-heading"
            className="bg-bg text-fg"
        >
            <div className="swiss-container pt-6 pb-0 sm:pt-10 lg:pt-0">
                <div ref={deckRef} className="deck">
                    <div className="deck-pin">
                        <SectionRail index="03" label="Services" />
                        <div className="deck-split">
                            <div className="deck-side">
                                <div id="services-heading">
                                    <SplitText
                                        tag="h2"
                                        text="What I *build*"
                                        textAlign="left"
                                        splitType="lines"
                                        mask
                                        from={{ yPercent: 105 }}
                                        to={{ yPercent: 0 }}
                                        duration={0.6}
                                        delay={60}
                                        ease="swissOut"
                                        threshold={0.2}
                                        rootMargin="-40px"
                                        className="font-display text-h2 tracking-[-0.02em] leading-[0.92] text-fg block w-full"
                                    />
                                </div>
                                <p className="m-0 mt-5 max-w-[34ch] font-sans text-[16px] leading-[1.55] text-muted">
                                    Four ways I work with founders and businesses. Every build is scoped before work starts.
                                </p>
                                <div className="deck-bar">
                                    <p
                                        className="m-0 font-mono text-[13px] tracking-[0.02em] text-fg tabular-nums"
                                        aria-live="polite"
                                    >
                                        {pad(active + 1)} / {pad(count)}
                                    </p>
                                    <div className="deck-dots">
                                        {PACKAGES.map((pkg, i) => (
                                            <button
                                                key={pkg.id}
                                                type="button"
                                                className="deck-dot"
                                                aria-label={`Show card ${i + 1} of ${count}: ${pkg.name}`}
                                                aria-current={i === active ? "true" : undefined}
                                                onClick={() => goTo(i)}
                                            >
                                                <span />
                                            </button>
                                        ))}
                                    </div>
                                    <p className="m-0 font-mono text-[12px] tracking-[0.02em] text-muted">
                                        Scroll through the four kinds of builds.
                                    </p>
                                </div>
                            </div>
                            <ol className="deck-list m-0 list-none p-0">
                                {PACKAGES.map((pkg, i) => {
                                    const v = VISUALS[pkg.emailSubject];
                                    return (
                                        <li
                                            key={pkg.id}
                                            className="deck-card"
                                            data-active={i === active ? "true" : "false"}
                                            data-visual={v ? "true" : "false"}
                                            style={{ "--i": i } as CSSProperties}
                                            onFocus={() => focusCard(i)}
                                        >
                                            <div className="deck-body">
                                                {v ? (
                                                    <div className="deck-visual">
                                                        <div className={`deck-shot${v.logo ? " deck-shot-logo" : ""}`}>
                                                            {v.url ? (
                                                                <div className="deck-chrome" aria-hidden="true">
                                                                    <i /><i /><i />
                                                                    <span>{v.url}</span>
                                                                </div>
                                                            ) : null}
                                                            <div className="deck-shot-img">
                                                                <Image
                                                                    src={v.src}
                                                                    alt={v.alt}
                                                                    width={v.logo ? 480 : 1280}
                                                                    height={v.logo ? 324 : 800}
                                                                    sizes={v.logo ? "240px" : "(min-width: 1024px) 440px, 100vw"}
                                                                    loading="lazy"
                                                                />
                                                            </div>
                                                        </div>
                                                        <p className="deck-proof">
                                                            <span>Built:&nbsp;</span>
                                                            {v.href ? (
                                                                <a
                                                                    href={v.href}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    aria-label={`Built: ${v.proof} (opens in a new tab)`}
                                                                >
                                                                    {v.proof}&nbsp;<span aria-hidden="true">↗</span>
                                                                </a>
                                                            ) : (
                                                                <span className="text-fg">{v.proof}</span>
                                                            )}
                                                        </p>
                                                    </div>
                                                ) : null}
                                                <div className="deck-text">
                                                    <div className="deck-index font-mono tabular-nums">
                                                        {pkg.badge}
                                                    </div>
                                                    <h3 className="m-0 mt-4 font-display text-[1.375rem] leading-[1.08] tracking-[-0.02em] text-fg sm:text-[1.5rem] [overflow-wrap:anywhere]">
                                                        {pkg.name}
                                                    </h3>
                                                    <p className="m-0 mt-2 font-sans text-[14px] leading-[1.45] text-muted [overflow-wrap:anywhere]">
                                                        {pkg.description}
                                                    </p>
                                                    <ul className="m-0 mt-3 grid list-none gap-y-1 p-0">
                                                        {pkg.features.map((feature) => (
                                                            <li
                                                                key={feature}
                                                                className="relative pl-4 font-sans text-[13px] leading-[1.4] text-fg [overflow-wrap:anywhere]"
                                                            >
                                                                <span aria-hidden="true" className="absolute left-0 top-0 font-mono text-muted">+</span>
                                                                {feature}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                    {CODE_CHIPS[pkg.emailSubject] ? (
                                                        <code className="service-chip text-muted">
                                                            {CODE_CHIPS[pkg.emailSubject]}
                                                        </code>
                                                    ) : null}
                                                    <div className="deck-actions">
                                                        <button
                                                            type="button"
                                                            onClick={() => handleScopeSelect(pkg.emailSubject)}
                                                            className="btn btn-secondary"
                                                        >
                                                            <BtnLabel>{pkg.ctaText || "Scope this build"}</BtnLabel>
                                                        </button>
                                                        <Link href={`/architecture/${pkg.emailSubject}`} className="btn-link">
                                                            <span className="link-underline">See the architecture</span>
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ol>
                        </div>
                    </div>
                </div>

                <p className="m-0 mt-6 pb-14 font-mono text-[12px] sm:text-[13px] tracking-[0.02em] text-muted lg:pb-20">
                    I also edit launch videos and reels for projects I build.
                </p>
            </div>
        </section>
    );
}
