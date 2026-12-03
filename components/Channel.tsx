"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { BtnLabel } from "./Btn";
import { useContent } from "./ContentProvider";
import SplitText from "./SplitText";

gsap.registerPlugin(CustomEase);
CustomEase.create("swissOut", "0.23,1,0.32,1");

/**
 * Odia web-dev teaching channel band under 05 / STACK.
 * Renders reels as lightweight link cards (no iframes on load).
 */
export default function Channel() {
    const { reels: CHANNEL_REELS, social: SOCIAL_LINKS } = useContent();

    const instagramUrl =
        SOCIAL_LINKS.find((s) => s.name.toLowerCase() === "instagram")?.url ??
        "https://www.instagram.com/iamsachindada";
    const youtubeUrl =
        SOCIAL_LINKS.find((s) => s.name.toLowerCase() === "youtube")?.url ??
        "https://www.youtube.com/@sachindadaorginals";

    return (
        <section
            id="channel"
            aria-labelledby="channel-heading"
            className="bg-bg text-fg"
        >
            <div className="swiss-container py-12 sm:py-16 lg:py-20">
                <div className="swiss-grid items-start">
                    <div className="swiss-rail">
                        <p className="m-0 font-mono text-[12px] sm:text-[13px] uppercase tracking-[0.02em] text-muted">
                            Odia channel
                        </p>
                    </div>

                    <div className="swiss-content min-w-0">
                        <div id="channel-heading">
                            <SplitText
                                tag="h2"
                                text="Making tech simple in *Odia*"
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

                        <p className="lede">
                            Builds, AI tools and setups, explained in Odia on Instagram.
                        </p>

                        <p className="m-0 mt-5 font-mono text-[12px] sm:text-[13px] tracking-[0.02em] text-fg tabular-nums">
                            200K+ views across Instagram, 3.7K followers
                        </p>

                        <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-3">
                            {CHANNEL_REELS.map((reel, index) => {
                                const reelUrl = `https://www.instagram.com/reel/${reel.code}/`;
                                return (
                                    <li key={reel.code} className="min-w-0">
                                        <a
                                            href={reelUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex h-full min-h-[140px] flex-col justify-between gap-4 rounded-[14px] border border-rule bg-surface p-5 text-fg no-underline transition-colors duration-150 hover:bg-surface-2"
                                        >
                                            <div className="space-y-2">
                                                <span className="block font-mono text-[12px] uppercase tracking-[0.02em] text-muted tabular-nums">
                                                    Reel {String(index + 1).padStart(2, "0")}
                                                </span>
                                                <span className="block font-sans text-[16px] font-medium leading-[1.4] text-fg [overflow-wrap:anywhere]">
                                                    {reel.title}
                                                </span>
                                            </div>

                                            <span className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[12px] sm:text-[13px] tracking-[0.02em] text-fg">
                                                <span className="link-underline">Watch on Instagram</span>
                                                <span aria-hidden="true" className="ext-arrow">↗</span>
                                            </span>
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>

                        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                            <a
                                href={instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-secondary w-full sm:w-auto"
                            >
                                <BtnLabel>Instagram @iamsachindada</BtnLabel>
                                <span aria-hidden="true" className="ext-arrow">↗</span>
                            </a>
                            <a
                                href={youtubeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-secondary w-full sm:w-auto"
                            >
                                <BtnLabel>YouTube @sachindadaorginals</BtnLabel>
                                <span aria-hidden="true" className="ext-arrow">↗</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
