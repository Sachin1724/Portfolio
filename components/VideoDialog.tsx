"use client";

import { useEffect, useRef } from "react";
import type { Embed } from "@/lib/embed";
import Asterisk from "./Asterisk";
import EmbedFrame from "./EmbedFrame";

interface VideoDialogProps {
    embed: Embed;
    title: string;
    sourceUrl: string;
    onClose: () => void;
}

/** In-page player: the project's own YouTube or Instagram video, with a link out to the original. */
export default function VideoDialog({ embed, title, sourceUrl, onClose }: VideoDialogProps) {
    const closeRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const prev = document.activeElement as HTMLElement | null;
        closeRef.current?.focus();
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKey);
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = prevOverflow;
            prev?.focus?.();
        };
    }, [onClose]);

    const portrait = embed.kind === "instagram" && embed.media === "4/5";
    const where = embed.kind === "youtube" ? "YouTube" : "Instagram";

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            data-ground="ink"
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md"
            onClick={onClose}
        >
            <div
                className={`relative w-full ${portrait ? "max-w-[420px]" : "max-w-[900px]"} rounded-2xl border border-paper/20 bg-ink p-3`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="mb-3 flex items-center justify-between gap-4 text-paper">
                    <p className="m-0 truncate font-mono text-[12px] uppercase tracking-[0.06em]">{title}</p>
                    <button
                        ref={closeRef}
                        type="button"
                        onClick={onClose}
                        aria-label="Close video"
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-paper/25 text-paper"
                    >
                        <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                            <path d="M5 5l14 14M19 5L5 19" />
                        </svg>
                    </button>
                </div>
                <EmbedFrame embed={embed} title={title} autoPlay className="rounded-xl" />
                <a
                    href={sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex min-h-[44px] items-center gap-2 font-mono text-[12px] uppercase tracking-[0.06em] text-paper no-underline"
                >
                    Open on {where}
                    <Asterisk className="text-[14px]" />
                </a>
            </div>
        </div>
    );
}
