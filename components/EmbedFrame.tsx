"use client";

import { useState } from "react";
import type { Embed } from "@/lib/embed";

// Instagram's embed header is a fixed ~54px; it is scrolled out of view so only the media shows.
const IG_HEADER = 54;

interface EmbedFrameProps {
    embed: Embed;
    title: string;
    autoPlay?: boolean;
    className?: string;
}

/**
 * Responsive video embed (YouTube or Instagram) with a shimmering skeleton until the frame loads.
 * Instagram is cropped to its media (4/5 or 16/9); YouTube is 16/9.
 */
export default function EmbedFrame({ embed, title, autoPlay = false, className = "" }: EmbedFrameProps) {
    const [loaded, setLoaded] = useState(false);
    const yt = embed.kind === "youtube";
    const ratio = yt ? "16 / 9" : embed.media === "16/9" ? "16 / 9" : "4 / 5";

    return (
        <div
            className={`relative w-full overflow-hidden bg-black [container-type:inline-size] ${className}`}
            style={{ aspectRatio: ratio }}
        >
            {!loaded && <div aria-hidden="true" className="skeleton absolute inset-0" />}
            {yt ? (
                <iframe
                    src={`https://www.youtube-nocookie.com/embed/${embed.id}?rel=0${autoPlay ? "&autoplay=1" : ""}`}
                    title={title}
                    loading="lazy"
                    allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                    onLoad={() => setLoaded(true)}
                    className="absolute inset-0 h-full w-full border-0"
                />
            ) : (
                <iframe
                    src={`https://www.instagram.com/p/${embed.code}/embed/`}
                    title={title}
                    loading="lazy"
                    allowFullScreen
                    scrolling="no"
                    onLoad={() => setLoaded(true)}
                    className="absolute left-0 block w-full border-0"
                    // Height ends just under the media so the embed stays top-aligned (taller frames centre their content).
                    style={{
                        top: -IG_HEADER,
                        height: `calc(${IG_HEADER + 10}px + ${embed.media === "16/9" ? "56.25cqw" : "125cqw"})`,
                    }}
                />
            )}
        </div>
    );
}
