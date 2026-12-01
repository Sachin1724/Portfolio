"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useContent } from "./ContentProvider";
import { BtnGhost } from "./Btn";
import SectionRail from "./SectionRail";
import SectionRule from "./SectionRule";
import SplitText from "./SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTACT_EMAIL = "sachinmallickff.19@gmail.com";

function buildQuoteMailto(packageName: string, emailSubject: string): string {
    const body = `Hi Sachin,\n\nI would like a quote for the ${packageName} package.\n\nProject details:\nTimeline:\n`;
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Four call sheets (one per PACKAGES entry). Each ends in a quote mailto.
 */
export default function Services() {
    const { packages: PACKAGES } = useContent();
    const sectionRef = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                if (document.documentElement.getAttribute("data-motion") === "off") return;
                const sheets = gsap.utils.toArray<HTMLElement>(".call-sheet", sectionRef.current);
                if (!sheets.length) return;
                gsap.set(sheets, { autoAlpha: 0 });
                const tl = gsap.timeline({
                    scrollTrigger: { trigger: ".call-sheets", start: "top 80%", once: true },
                });
                sheets.forEach((el, i) => {
                    tl.set(el, { autoAlpha: 0.12 }, i * 0.12).set(el, { autoAlpha: 1 }, i * 0.12 + 0.04);
                });
            });
        },
        { scope: sectionRef }
    );

    return (
        <section
            ref={sectionRef}
            id="services"
            data-ground="ink"
            aria-labelledby="services-heading"
            className="bg-[var(--bg)] text-[var(--fg)]"
        >
            <div className="swiss-container py-24 lg:py-36">
                <div className="swiss-grid items-start">
                    <SectionRail index="08" label="Services" inverted />

                    <div className="swiss-content min-w-0">
                        <div id="services-heading">
                            <SplitText
                                tag="h2"
                                text="SERVICES"
                                textAlign="left"
                                splitType="chars"
                                effect="rise"
                                mask
                                duration={0.9}
                                delay={22}
                                threshold={0.2}
                                rootMargin="-40px"
                                className="display-mask font-display text-d1 uppercase text-paper tracking-[0.01em] block pb-[0.14em]"
                            />
                        </div>

                        <p className="lede mb-10 lg:mb-14">
                            What I make for clients. Every project is quoted to its scope.
                        </p>

                        <ul className="call-sheets m-0 p-0 list-none grid grid-cols-1 lg:grid-cols-2 gap-px bg-paper/20 border border-paper/20">
                            {PACKAGES.map((pkg, i) => (
                                <li
                                    key={pkg.id}
                                    className="call-sheet bg-[var(--bg)] p-8 lg:p-10 flex flex-col gap-5 min-w-0"
                                >
                                    <p className="font-mono text-[12px] uppercase text-graphite-ink m-0">
                                        Call sheet {String(i + 1).padStart(2, "0")} / {pkg.badge}
                                    </p>
                                    <h3 className="font-display text-[2.5rem] leading-[0.98] uppercase tracking-[0.005em] text-paper m-0 [overflow-wrap:anywhere]">
                                        {pkg.name}
                                    </h3>
                                    <p className="font-body text-[16px] leading-[1.5] text-[var(--muted)] m-0 max-w-[52ch]">
                                        {pkg.description}
                                    </p>
                                    <ul className="m-0 p-0 list-none space-y-2">
                                        {pkg.features.map((feature) => (
                                            <li
                                                key={feature}
                                                className="relative pl-5 font-body text-[15px] leading-[1.45] text-paper"
                                            >
                                                <span aria-hidden="true" className="absolute left-0 top-0 text-lime-ink font-mono">
                                                    +
                                                </span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-auto pt-2">
                                        <BtnGhost
                                            href={buildQuoteMailto(pkg.name, pkg.emailSubject)}
                                            ariaLabel={`${pkg.ctaText}: ${pkg.name}`}
                                            className="w-full sm:w-auto"
                                        >
                                            {pkg.ctaText}
                                        </BtnGhost>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
            <div className="swiss-container">
                <SectionRule ground="ink" />
            </div>
        </section>
    );
}
