"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { prefersReducedMotion, registerSwissMotion } from "@/lib/motion";
import { BtnLabel } from "./Btn";
import { useContent } from "./ContentProvider";
import SectionRail from "./SectionRail";
import SplitText from "./SplitText";

gsap.registerPlugin(CustomEase);
CustomEase.create("swissOut", "0.23,1,0.32,1");
registerSwissMotion();

const ABOUT_PARAGRAPHS = [
    "I'm Sachidananda Mallick, an independent developer and product builder. I build digital products, SaaS platforms, e-commerce systems and AI applications for businesses, brands and founders.",
    "From frontend experiences and backend architecture to deployment and optimization, I enjoy taking ideas from concept to production. Beyond client work, I explore voice AI, automation, emerging technologies and experimental software projects.",
];

/** Words go from dim to full ink as the paragraph crosses the viewport (opacity only, scrubbed). */
function WordReveal({ text, className }: { text: string; className: string }) {
    const ref = useRef<HTMLParagraphElement>(null);
    const words = text.split(" ");

    useGSAP(
        () => {
            const el = ref.current;
            if (!el || prefersReducedMotion()) return;
            const nodes = el.querySelectorAll(".wr-word");
            gsap.fromTo(
                nodes,
                { opacity: 0.25 },
                {
                    opacity: 1,
                    duration: 1,
                    ease: "none",
                    stagger: 1 / nodes.length,
                    scrollTrigger: {
                        trigger: el,
                        start: "top 82%",
                        end: "bottom 48%",
                        scrub: true,
                    },
                }
            );
            return () => {
                ScrollTrigger.getAll().forEach((st) => {
                    if (st.trigger === el) st.kill();
                });
            };
        },
        { scope: ref, dependencies: [text], revertOnUpdate: true }
    );

    return (
        <p ref={ref} className={className}>
            {words.map((w, i) => (
                <span key={i}>
                    <span className="wr-word">{w}</span>
                    {i < words.length - 1 ? " " : null}
                </span>
            ))}
        </p>
    );
}

/**
 * 03 / ABOUT: Developer-first two-paragraph bio using confirmed owner facts only,
 * with resume download and GitHub / LinkedIn links.
 */
export default function About() {
    const { social: SOCIAL_LINKS } = useContent();

    const githubUrl =
        SOCIAL_LINKS.find((s) => s.name.toLowerCase() === "github")?.url ??
        "https://github.com/Sachin1724";
    const linkedinUrl =
        SOCIAL_LINKS.find((s) => s.name.toLowerCase() === "linkedin")?.url ??
        "https://www.linkedin.com/in/sachidananda-mallick/";

    return (
        <section
            id="about"
            aria-labelledby="about-heading"
            className="bg-bg text-fg"
        >
            <div className="swiss-container py-14 sm:py-20 lg:py-28">
                <SectionRail index="04" label="About">
                    <div id="about-heading">
                        <SplitText
                            tag="h2"
                            text="I build for the web and cut what gets *in the way*."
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
                </SectionRail>

                <div className="swiss-grid mt-8 sm:mt-10">
                    <div className="min-w-0 lg:col-span-7 lg:col-start-4">
                        <div className="max-w-[62ch] space-y-5">
                            {ABOUT_PARAGRAPHS.map((paragraph, index) =>
                                index === 0 ? (
                                    <WordReveal
                                        key={index}
                                        text={paragraph}
                                        className="m-0 font-sans text-fg [overflow-wrap:anywhere] text-[1.125rem] sm:text-[1.25rem] leading-[1.55]"
                                    />
                                ) : (
                                    <p
                                        key={index}
                                        className="m-0 font-sans text-muted [overflow-wrap:anywhere] text-[1rem] leading-[1.6]"
                                    >
                                        {paragraph}
                                    </p>
                                )
                            )}
                        </div>

                        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
                            <a
                                href="/assets/Resume_New.pdf"
                                download
                                className="btn btn-secondary w-full sm:w-auto"
                            >
                                <BtnLabel>Download resume</BtnLabel>
                            </a>

                            <a
                                href={githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-link w-fit"
                            >
                                <span className="link-underline">GitHub</span>
                                <span aria-hidden="true" className="ext-arrow">↗</span>
                            </a>

                            <a
                                href={linkedinUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-link w-fit"
                            >
                                <span className="link-underline">LinkedIn</span>
                                <span aria-hidden="true" className="ext-arrow">↗</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
