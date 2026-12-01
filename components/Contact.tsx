"use client";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useContent } from "./ContentProvider";
import BtnArrow from "./BtnArrow";
import { BtnCmd, BtnRec } from "./Btn";
import ClickSpark from "./ClickSpark";
import SectionRail from "./SectionRail";
import SectionRule from "./SectionRule";
import SplitText from "./SplitText";

const CONTACT_EMAIL = "sachinmallickff.19@gmail.com";
const BRIEF_SUBJECT = "Project Brief - Sachin Dada";
const BRIEF_BODY =
    "Hi Sachin,\n\nI'm reaching out with a project brief.\n\nPackage / Scope:\nTimeline:\nNotes:\n";
const BRIEF_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    BRIEF_SUBJECT
)}&body=${encodeURIComponent(BRIEF_BODY)}`;

const DM_KEYWORDS = [
    { keyword: "REELS", desc: "Reel Retainer" },
    { keyword: "VIDEO", desc: "Full Video Starter" },
    { keyword: "BRAND", desc: "Brand Starter" },
    { keyword: "WEBSITE", desc: "Landing Page" },
    { keyword: "COLLAB", desc: "Brand deals / sponsorship" },
];

type CopyState = "idle" | "copied" | "error";

/**
 * Inverted ink contact poster section with mailto CTA, clipboard copy state,
 * Instagram DM keywords, social links, and footer line.
 */
export default function Contact() {
    const { social: SOCIAL_LINKS } = useContent();
    const resetTimerRef = useRef<number | null>(null);
    const [copyState, setCopyState] = useState<CopyState>("idle");
    const [sparkOff, setSparkOff] = useState(false);

    useEffect(() => {
        const q = window.matchMedia("(prefers-reduced-motion: reduce)");
        const sync = () =>
            setSparkOff(
                q.matches ||
                    document.documentElement.getAttribute("data-motion") === "off"
            );
        sync();
        q.addEventListener("change", sync);
        return () => q.removeEventListener("change", sync);
    }, []);

    useEffect(() => {
        return () => {
            if (resetTimerRef.current !== null) {
                window.clearTimeout(resetTimerRef.current);
            }
        };
    }, []);

    const scheduleReset = () => {
        if (resetTimerRef.current !== null) {
            window.clearTimeout(resetTimerRef.current);
        }
        resetTimerRef.current = window.setTimeout(() => {
            setCopyState("idle");
        }, 2500);
    };

    const handleCopyEmail = async () => {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(CONTACT_EMAIL);
                setCopyState("copied");
                scheduleReset();
                return;
            }
            throw new Error("Clipboard API unavailable");
        } catch {
            try {
                const textarea = document.createElement("textarea");
                textarea.value = CONTACT_EMAIL;
                textarea.setAttribute("readonly", "");
                textarea.style.position = "fixed";
                textarea.style.opacity = "0";
                document.body.appendChild(textarea);
                textarea.select();
                const ok = document.execCommand("copy");
                document.body.removeChild(textarea);
                if (!ok) {
                    throw new Error("execCommand copy failed");
                }
                setCopyState("copied");
            } catch {
                setCopyState("error");
            }
            scheduleReset();
        }
    };

    const copyButtonLabel =
        copyState === "copied"
            ? "Copied"
            : copyState === "error"
              ? "Copy failed, select the address"
              : "Copy email";

    const instagramUrl =
        SOCIAL_LINKS.find((item) => item.name === "Instagram")?.url ??
        "https://www.instagram.com/iamsachindada";

    return (
        <section
            id="contact"
            data-ground="ink"
            aria-labelledby="contact-heading"
            className="bg-[var(--bg)] text-[var(--fg)] overflow-hidden"
        >
            <div className="swiss-container pt-24 pb-12 lg:pt-36 lg:pb-16">
                <div className="swiss-grid items-start">
                    <SectionRail
                        index="10"
                        label="Contact"
                        inverted
                    />

                    <div className="swiss-content min-w-0">
                        <div className="grid grid-cols-1 lg:grid-cols-9 gap-10 lg:gap-6 items-end">
                            <div className="lg:col-span-5 min-w-0">
                                <div id="contact-heading" tabIndex={-1}>
                                    <SplitText
                                        tag="h2"
                                        text="SEND THE BRIEF"
                                        textAlign="left"
                                        splitType="chars"
                                        effect="rise"
                                        mask
                                        duration={0.9}
                                        delay={22}
                                        threshold={0.2}
                                        rootMargin="-40px"
                                        className="display-mask font-display uppercase text-paper text-[clamp(2.75rem,6.8vw,6.625rem)] leading-[0.96] tracking-[0.01em] block pb-[0.14em]"
                                    />
                                </div>

                                <ClickSpark
                                    sparkColor="#CCFF33"
                                    sparkCount={8}
                                    sparkSize={10}
                                    sparkRadius={22}
                                    duration={400}
                                    disabled={sparkOff}
                                >
                                <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                                    <BtnRec
                                        href={BRIEF_MAILTO}
                                        className="w-full sm:w-auto"
                                    >
                                        Email me the brief
                                    </BtnRec>

                                    <BtnCmd
                                        href={instagramUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full sm:w-auto"
                                    >
                                        DM @iamsachindada
                                    </BtnCmd>
                                </div>

                                <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
                                    <span className="font-body text-[18px] sm:text-[20px] font-medium text-paper select-all break-all">
                                        {CONTACT_EMAIL}
                                    </span>

                                    <BtnCmd onCopy={handleCopyEmail} doneLabel="copied">
                                        {copyButtonLabel}
                                    </BtnCmd>

                                    <span className="sr-only" aria-live="polite">
                                        {copyState === "copied"
                                            ? "Email address copied to clipboard."
                                            : copyState === "error"
                                              ? "Copy failed, select the email address manually."
                                              : ""}
                                    </span>
                                </div>
                                </ClickSpark>
                            </div>

                            <div className="lg:col-span-4 min-w-0">
                                <div className="relative w-full aspect-square lg:aspect-[4/5] overflow-hidden">
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-x-0 bottom-0 top-[78%] lg:top-[58%] bg-lime z-0"
                                    />
                                    <Image
                                        src="/assets/sachin-portrait.webp"
                                        alt=""
                                        width={1200}
                                        height={1931}
                                        quality={80}
                                        sizes="(min-width: 1024px) 28vw, 92vw"
                                        onLoad={() => ScrollTrigger.refresh()}
                                        className="pointer-events-none select-none absolute left-1/2 top-[3%] lg:top-[4%] w-[120%] max-w-none h-auto -translate-x-[50.5%] z-10"
                                    />
                                </div>
                            </div>
                        </div>

                        <SectionRule ground="ink" className="mt-12 lg:mt-14" />
                        <div className="pt-8 grid grid-cols-1 lg:grid-cols-9 gap-8 lg:gap-6">
                            <div className="lg:col-span-5 space-y-4">
                                <h3 className="font-body text-[16px] font-medium text-paper">
                                    Or DM a keyword on Instagram
                                </h3>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-1 m-0 p-0 list-none">
                                    {DM_KEYWORDS.map((item) => (
                                        <li
                                            key={item.keyword}
                                            className="flex items-baseline gap-2.5 min-w-0"
                                        >
                                            <span className="font-mono text-[12px] uppercase tracking-[0.06em] text-paper border border-[var(--border)] rounded-[2px] px-2 py-0.5 shrink-0">
                                                {item.keyword}
                                            </span>
                                            <span className="font-body text-[15px] text-[var(--muted)] min-w-0">
                                                {item.desc}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="lg:col-span-4 space-y-4">
                                <h3 className="font-body text-[16px] font-medium text-paper">
                                    Elsewhere
                                </h3>
                                <ul className="grid grid-cols-2 gap-3 m-0 p-0 list-none">
                                    {SOCIAL_LINKS.map((social) => (
                                        <li key={social.name}>
                                            <a
                                                href={social.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn-link"
                                            >
                                                <span>{social.name}</span>
                                                <BtnArrow />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <SectionRule ground="ink" className="mt-16" />
                        <footer className="pt-6">
                            <p className="font-body text-[13px] text-[var(--muted)]">
                                © 2026 Sachidananda Mallick (Sachin Dada). Odisha, India.
                            </p>
                        </footer>
                    </div>
                </div>
            </div>
        </section>
    );
}
