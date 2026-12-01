"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useContent } from "./ContentProvider";
import CrewPass from "./CrewPass";
import BtnArrow from "./BtnArrow";
import { BtnRec } from "./Btn";
import SectionRail from "./SectionRail";
import SectionRule from "./SectionRule";
import SplitText from "./SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const BRIEF_MAILTO =
    "mailto:sachinmallickff.19@gmail.com?subject=Project%20Brief%20-%20Sachin%20Dada";

// OWNER TO REVIEW: first-person draft copy
const ABOUT_PARAGRAPHS = [
    "I'm Sachin. My full name is Sachidananda Mallick, and I'm doing my B.Tech in Computer Science at BPUT in Odisha. I started editing videos for clients in 2022. Soon after, I started building websites, and I never picked one over the other.",
    "Both jobs come down to the same thing for me: cutting what doesn't need to be there. In a reel, that's the extra second before the hook. On a website, it's the extra click before someone can buy. I'd rather hand you less, done properly.",
    "If you need a reel cut, a store built, or both, send me the brief.",
];

const TILE_MARKS: { label: string; detail: string; href?: string }[] = [
    { label: "CUT", detail: "Reels, promos and event films" },
    { label: "CODE", detail: "Websites, stores and billing systems" },
    { label: "TEACH", detail: "Web development lessons in Odia", href: "#channel" },
];

/**
 * Offset manifesto About section with staggered portrait tile row,
 * vertical desktop playhead, and horizontal mobile cut.
 */
export default function About() {
    const { social: SOCIAL_LINKS } = useContent();
    const sectionRef = useRef<HTMLElement>(null);

    const instagramUrl =
        SOCIAL_LINKS.find((s) => s.name.toLowerCase() === "instagram")?.url ??
        "https://www.instagram.com/iamsachindada";
    const youtubeUrl =
        SOCIAL_LINKS.find((s) => s.name.toLowerCase() === "youtube")?.url ??
        "https://www.youtube.com/@sachindadaorginals";

    useGSAP(
        () => {
            const section = sectionRef.current;
            if (!section) return;

            const mm = gsap.matchMedia();

            mm.add(
                "(prefers-reduced-motion: no-preference) and (min-width: 1024px)",
                () => {
                    gsap.fromTo(
                        ".about-playhead-v",
                        { scaleY: 0 },
                        {
                            scaleY: 1,
                            ease: "none",
                            scrollTrigger: {
                                trigger: section,
                                start: "top 70%",
                                end: "bottom 60%",
                                scrub: 0.6,
                            },
                        }
                    );
                }
            );

            mm.add(
                "(prefers-reduced-motion: no-preference) and (max-width: 1023px)",
                () => {
                    gsap.fromTo(
                        ".about-playhead-h",
                        { scaleX: 0 },
                        {
                            scaleX: 1,
                            ease: "none",
                            scrollTrigger: {
                                trigger: section,
                                start: "top 70%",
                                end: "bottom 60%",
                                scrub: 0.6,
                            },
                        }
                    );
                }
            );
        },
        { scope: sectionRef }
    );

    return (
        <section
            ref={sectionRef}
            id="about"
            data-ground="paper"
            aria-labelledby="about-heading"
            className="bg-[var(--bg)] text-[var(--fg)]"
        >
            <div className="swiss-container py-24 lg:py-36">
                <div className="swiss-grid items-start">
                <SectionRail index="04" label="About" />

                <div className="swiss-content min-w-0">
                    <div className="grid grid-cols-1 md:grid-cols-9 gap-4 md:gap-6 items-start mb-12 lg:mb-16 min-w-0">
                        <div className="order-3 md:order-1 md:col-span-3 min-w-0 p-5 md:p-6 bg-ink text-paper border border-ink flex flex-col justify-between gap-8">
                            <span className="font-display text-[clamp(2.75rem,6.2vw,6.5rem)] leading-[0.95] tracking-[0em] text-lime-ink tabular-nums">
                                2022
                            </span>
                            <p className="font-body text-[18px] leading-[1.45] text-paper">
                                Editing for clients since 2022. B.Tech CSE at BPUT, Odisha.
                            </p>
                        </div>

                        <div className="order-1 md:order-2 md:col-span-3 min-w-0">
                            <CrewPass />
                        </div>

                        <div className="order-2 md:order-3 md:col-span-3 min-w-0 p-5 md:p-6 bg-paper text-ink border border-ink flex flex-col">
                            <ul className="m-0 p-0 list-none flex flex-col divide-y divide-ink/15">
                                {TILE_MARKS.map((mark) => (
                                    <li
                                        key={mark.label}
                                        className="flex flex-col gap-1.5 py-4 first:pt-0 last:pb-0 min-w-0"
                                    >
                                        <span className="font-display uppercase text-[1.3125rem] leading-[0.98] tracking-[0.005em] text-ink shrink-0">
                                            {mark.label}
                                        </span>
                                        {mark.href ? (
                                            <a
                                                href={mark.href}
                                                className="btn-link w-fit min-h-[44px] font-body text-[20px] leading-[1.35] text-graphite min-w-0 [overflow-wrap:anywhere]"
                                            >
                                                <span>{mark.detail}</span>
                                                <BtnArrow />
                                            </a>
                                        ) : (
                                            <span className="font-body text-[20px] leading-[1.35] text-graphite min-w-0 [overflow-wrap:anywhere]">
                                                {mark.detail}
                                            </span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div id="about-heading" tabIndex={-1}>
                        <SplitText
                            tag="h2"
                            text="I EDIT LIKE A DEVELOPER AND BUILD LIKE AN EDITOR."
                            textAlign="left"
                            splitType="chars"
                            effect="rise"
                            mask
                            duration={0.9}
                            delay={22}
                            threshold={0.2}
                            rootMargin="-40px"
                            className="display-mask font-display text-d2 uppercase text-ink mb-8 lg:mb-12 min-w-0 tracking-[0.015em] block pb-[0.14em]"
                        />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-9 gap-6 min-w-0">
                        <div className="relative lg:col-start-3 lg:col-span-6 min-w-0">
                    <div
                        aria-hidden="true"
                        className="about-playhead-v hidden lg:block absolute top-0 bottom-0 -left-3 w-px bg-ink origin-top"
                    />
                    <div
                        aria-hidden="true"
                        className="about-playhead-h lg:hidden w-full h-px bg-ink mb-8 origin-left"
                    />

                    <div className="space-y-5">
                        {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                            <p
                                key={index}
                                className={`font-body text-ink max-w-[62ch] [overflow-wrap:anywhere] ${
                                    index === 0
                                        ? "text-[1.125rem] sm:text-[1.25rem] leading-[1.55]"
                                        : "text-body"
                                }`}
                            >
                                {paragraph}
                            </p>
                        ))}
                    </div>

                    <div className="mt-10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 sm:gap-6">
                        <BtnRec
                            href={BRIEF_MAILTO}
                            ground="paper"
                            className="w-full sm:w-auto"
                        >
                            Send a project brief
                        </BtnRec>

                        <a href="/assets/Resume_New.pdf" download className="btn-link w-fit">
                            <span>Download resume</span>
                            <BtnArrow />
                        </a>

                        <a
                            href={instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-link w-fit"
                        >
                            <span>@iamsachindada on Instagram</span>
                            <BtnArrow />
                        </a>

                        <a
                            href={youtubeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-link w-fit"
                        >
                            <span>YouTube channel</span>
                            <BtnArrow />
                        </a>
                    </div>
                        </div>
                    </div>
                </div>
            </div>
            </div>
            <div className="swiss-container">
                <SectionRule ground="paper" />
            </div>
        </section>
    );
}
