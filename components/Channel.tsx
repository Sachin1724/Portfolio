"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useContent } from "./ContentProvider";
import type { ChannelReel } from "@/types";
import { BtnCmd } from "./Btn";
import EmbedFrame from "./EmbedFrame";
import SectionRail from "./SectionRail";
import SectionRule from "./SectionRule";
import SplitText from "./SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);


function ReelCard({ reel }: { reel: ChannelReel }) {
    // Official Instagram embed: streams from Instagram, nothing is downloaded or hosted here.
    return (
        <li className="reel-card min-w-0 shrink-0 basis-[86vw] sm:basis-auto snap-start">
            <div className="flex aspect-[4/5] items-center overflow-hidden rounded-xl border border-paper/25 bg-black">
                <EmbedFrame embed={{ kind: "instagram", code: reel.code, media: reel.media ?? "4/5" }} title={reel.title} />
            </div>
        </li>
    );
}

/**
 * SC 06 Channel: Odia web-dev teaching, shown as reel cards in an editor frame.
 * Instagram reels are embedded live from Instagram.
 */
export default function Channel() {
    const { reels: CHANNEL_REELS, social: SOCIAL_LINKS } = useContent();
    const link = (name: string) => SOCIAL_LINKS.find((s) => s.name === name)?.url ?? "";
    const INSTAGRAM = link("Instagram");
    const YOUTUBE = link("YouTube");
    const sectionRef = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                if (document.documentElement.getAttribute("data-motion") === "off") return;
                const cards = gsap.utils.toArray<HTMLElement>(".reel-card", sectionRef.current);
                if (!cards.length) return;
                gsap.set(cards, { autoAlpha: 0 });
                const tl = gsap.timeline({
                    scrollTrigger: { trigger: ".reel-row", start: "top 75%", once: true },
                });
                cards.forEach((el, i) => {
                    tl.set(el, { autoAlpha: 0.12 }, i * 0.16).set(el, { autoAlpha: 1 }, i * 0.16 + 0.04);
                });
            });
        },
        { scope: sectionRef }
    );

    return (
        <section
            ref={sectionRef}
            id="channel"
            data-ground="ink"
            aria-labelledby="channel-heading"
            className="bg-[var(--bg)] text-[var(--fg)]"
        >
            <div className="swiss-container py-24 lg:py-36">
                <div className="swiss-grid items-start">
                    <SectionRail index="06" label="Channel" inverted />

                    <div className="swiss-content min-w-0">
                        <p className="font-mono text-[12px] uppercase text-[var(--muted)] m-0 mb-3 inline-flex items-center gap-2">
                            <span aria-hidden="true" className="rec-dot w-2 h-2 rounded-full bg-rec" />
                            ON AIR
                        </p>
                        <div id="channel-heading" tabIndex={-1}>
                            <SplitText
                                tag="h2"
                                text="I TEACH WEB DEV IN ODIA."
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
                            A lot of good tutorials assume you think in English, so I make mine in
                            Odia. Web development lessons on Instagram and YouTube, and reels I
                            have been editing since 2022.
                        </p>

                        <p className="font-mono text-[13px] uppercase tracking-[0.02em] text-paper m-0 mb-6 flex flex-wrap gap-x-6 gap-y-1">
                            <span>200K+ views across Instagram</span>
                            <span>3.7K followers</span>
                        </p>

                        <div className="border border-paper/25 rounded-xl overflow-hidden min-w-0">
                            <div
                                aria-hidden="true"
                                className="flex gap-0 border-b border-paper/25 font-mono text-[12px] text-graphite-ink overflow-hidden"
                            >
                                <span className="px-4 py-2 text-paper border-r border-paper/25">lesson-01.html</span>
                                <span className="px-4 py-2 border-r border-paper/25">lesson-02.css</span>
                                <span className="hidden sm:inline px-4 py-2 border-r border-paper/25">lesson-03.js</span>
                            </div>
                            <div className="p-4 sm:p-6">
                                <ul className="reel-row m-0 p-0 list-none flex gap-4 overflow-x-auto snap-x snap-mandatory sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                                    {CHANNEL_REELS.map((reel) => (
                                        <ReelCard key={reel.code} reel={reel} />
                                    ))}
                                </ul>
                                <p
                                    aria-hidden="true"
                                    className="sm:hidden font-mono text-[12px] text-graphite-ink mt-3 mb-0"
                                >
                                    swipe -&gt;
                                </p>
                            </div>
                            <div
                                aria-hidden="true"
                                className="flex flex-wrap gap-x-4 border-t border-paper/25 px-4 py-2 font-mono text-[12px] text-graphite-ink"
                            >
                                <span>
                                    <span className="text-rec">REC</span>
                                </span>
                                <span>lang: odia</span>
                                <span>@iamsachindada</span>
                            </div>
                        </div>

                        <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-4">
                            <BtnCmd href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                                open instagram @iamsachindada
                            </BtnCmd>
                            <BtnCmd href={YOUTUBE} target="_blank" rel="noopener noreferrer">
                                open youtube @sachindadaorginals
                            </BtnCmd>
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
