"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BOOKING_URL, CONTACT_EMAIL, openCallRequest } from "@/lib/booking";
import { BtnLabel } from "./Btn";
import { showToast } from "@/lib/toast";
import { useContent } from "./ContentProvider";
import FooterWordmark from "./FooterWordmark";
import Magnetic from "./Magnetic";
import SectionRail from "./SectionRail";
import SplitText from "./SplitText";

gsap.registerPlugin(CustomEase);
CustomEase.create("swissOut", "0.23,1,0.32,1");

const SCOPE_KEYS = ["landing", "business", "commerce", "app"] as const;
type ScopeKey = (typeof SCOPE_KEYS)[number];

const FALLBACK_SCOPE_LABELS: Record<ScopeKey, string> = {
    landing: "Landing pages",
    business: "Business websites with an admin panel",
    commerce: "Online stores and billing",
    app: "Custom web apps and B2B platforms",
};

const TIMELINE_OPTIONS = [
    "1 to 2 weeks",
    "2 to 4 weeks",
    "Flexible",
] as const;

type CopyState = "idle" | "copied" | "fallback";

interface ScopeOption {
    key: ScopeKey;
    label: string;
}

function resolveScopeKey(
    raw: string | null | undefined,
    options: ScopeOption[]
): ScopeKey | null {
    if (!raw) return null;
    const normalized = raw.trim().toLowerCase();
    if (!normalized) return null;

    const byKey = options.find((opt) => opt.key === normalized);
    if (byKey) return byKey.key;

    const byLabel = options.find(
        (opt) => opt.label.toLowerCase() === normalized
    );
    if (byLabel) return byLabel.key;

    return null;
}

function readScopeFromLocation(options: ScopeOption[]): {
    key: ScopeKey | null;
    fromContactHash: boolean;
} {
    const searchType = new URLSearchParams(window.location.search).get("type");
    const rawHash = window.location.hash || "";
    const hashQueryIndex = rawHash.indexOf("?");
    const hashType =
        hashQueryIndex >= 0
            ? new URLSearchParams(rawHash.slice(hashQueryIndex + 1)).get("type")
            : null;

    const key = resolveScopeKey(hashType ?? searchType, options);
    return {
        key,
        fromContactHash: rawHash.toLowerCase().startsWith("#contact"),
    };
}

/**
 * 06 / CONTACT: Swiss scope builder form with radio-chip project type & timeline,
 * notes textarea, mailto brief, booking helper, clipboard copy, socials, and footer.
 */
export default function Contact() {
    const { packages: PACKAGES, social: SOCIAL_LINKS } = useContent();
    const lenis = useLenis();

    const scopeOptions = useMemo<ScopeOption[]>(() => {
        return SCOPE_KEYS.map((key) => {
            const match = PACKAGES.find(
                (pkg) =>
                    pkg.emailSubject?.trim().toLowerCase() === key ||
                    pkg.id?.trim().toLowerCase() === key
            );
            return {
                key,
                label: match?.name || FALLBACK_SCOPE_LABELS[key],
            };
        });
    }, [PACKAGES]);

    const [projectType, setProjectType] = useState<ScopeKey | "">("");
    const [timeline, setTimeline] = useState<string>("");
    const [notes, setNotes] = useState("");
    const [typeError, setTypeError] = useState(false);
    const [mailtoOpened, setMailtoOpened] = useState(false);
    const [copyState, setCopyState] = useState<CopyState>("idle");
    const [submitting, setSubmitting] = useState(false);
    const [pulse, setPulse] = useState<{ key: ScopeKey; n: number } | null>(null);
    const projectTypeRef = useRef<ScopeKey | "">("");
    const submitTimersRef = useRef<number[]>([]);

    const radioRefs = useRef<Record<ScopeKey, HTMLInputElement | null>>({
        landing: null,
        business: null,
        commerce: null,
        app: null,
    });
    const emailTextRef = useRef<HTMLSpanElement>(null);
    const resetTimerRef = useRef<number | null>(null);

    const selectScope = useCallback(
        (key: ScopeKey, preventScroll: boolean) => {
            setProjectType(key);
            projectTypeRef.current = key;
            setTypeError(false);
            window.requestAnimationFrame(() => {
                radioRefs.current[key]?.focus({ preventScroll });
            });
        },
        []
    );

    useEffect(() => {
        const { key, fromContactHash } = readScopeFromLocation(scopeOptions);
        if (key) {
            selectScope(key, !fromContactHash);
        }

        const onScopeSelect = (event: Event) => {
            const detail = (event as CustomEvent<string>).detail;
            const resolved = resolveScopeKey(detail, scopeOptions);
            if (resolved) {
                selectScope(resolved, true);
            }
        };

        const onHashChange = () => {
            const next = readScopeFromLocation(scopeOptions);
            if (next.key) {
                selectScope(next.key, !next.fromContactHash);
            }
        };

        // After the scroll lands, pulse the chosen chip's square once.
        const onScopeLanded = () => {
            const key = projectTypeRef.current;
            if (key) setPulse((prev) => ({ key, n: (prev?.n ?? 0) + 1 }));
        };

        window.addEventListener("scope:select", onScopeSelect);
        window.addEventListener("scope:landed", onScopeLanded);
        window.addEventListener("hashchange", onHashChange);
        return () => {
            window.removeEventListener("scope:landed", onScopeLanded);
            window.removeEventListener("scope:select", onScopeSelect);
            window.removeEventListener("hashchange", onHashChange);
        };
    }, [scopeOptions, selectScope]);

    useEffect(() => {
        const submitTimers = submitTimersRef.current;
        return () => {
            if (resetTimerRef.current !== null) {
                window.clearTimeout(resetTimerRef.current);
            }
            submitTimers.forEach((id) => window.clearTimeout(id));
        };
    }, []);

    const selectedOption = scopeOptions.find((opt) => opt.key === projectType);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!selectedOption) {
            setTypeError(true);
            radioRefs.current[scopeOptions[0].key]?.focus();
            return;
        }

        const subject = `New project: ${selectedOption.label}`;
        const bodyLines = [
            "Hi Sachin,",
            "",
            `Project type: ${selectedOption.label}`,
            `Timeline: ${timeline || "Not specified"}`,
            `Notes: ${notes.trim() || "None"}`,
            "",
        ];
        const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
            subject
        )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

        const open = () => {
            window.location.href = href;
            setMailtoOpened(true);
            setCopyState("idle");
        };
        if (submitting) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            open();
            return;
        }
        // Brief label swap (200ms crossfade) before the mailto fires.
        setSubmitting(true);
        submitTimersRef.current.push(
            window.setTimeout(() => {
                open();
                submitTimersRef.current.push(
                    window.setTimeout(() => setSubmitting(false), 400)
                );
            }, 260)
        );
    };

    const handleRequestCall = () => {
        openCallRequest(selectedOption?.label);
        if (!BOOKING_URL) {
            setMailtoOpened(true);
            setCopyState("idle");
        }
    };

    const selectFallbackEmail = () => {
        const el = emailTextRef.current;
        if (!el) return;
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
    };

    const handleCopyEmail = async () => {
        try {
            if (!navigator.clipboard) {
                throw new Error("Clipboard API unavailable");
            }
            await navigator.clipboard.writeText(CONTACT_EMAIL);
            setCopyState("copied");
            showToast("Email copied");
            if (resetTimerRef.current !== null) {
                window.clearTimeout(resetTimerRef.current);
            }
            resetTimerRef.current = window.setTimeout(() => {
                setCopyState("idle");
            }, 2000);
        } catch {
            setCopyState("fallback");
            selectFallbackEmail();
        }
    };

    const handleBackToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
        const mainEl = document.getElementById("main");
        if (!mainEl) return;
        e.preventDefault();

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (lenis && !reduceMotion) {
            lenis.scrollTo(0, {
                onComplete: () => {
                    mainEl.focus({ preventScroll: true });
                },
            });
        } else {
            window.scrollTo({ top: 0, behavior: "auto" });
            mainEl.focus({ preventScroll: true });
        }
    };

    return (
        <section
            id="contact"
            aria-labelledby="contact-heading"
            className="bg-bg text-fg"
        >
            <div className="swiss-container pt-16 pb-12 sm:pt-24 sm:pb-14 lg:pt-32 lg:pb-16">
                <SectionRail index="07" label="Contact">
                    <div id="contact-heading">
                        <SplitText
                            tag="h2"
                            text="What do you want to *build*?"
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
                        Pick a project type and timeline, then email the brief or request a call.
                    </p>
                </SectionRail>

                <div className="swiss-grid mt-10 sm:mt-12">
                    <div className="swiss-content min-w-0">
                        <form
                            noValidate
                            onSubmit={handleSubmit}
                            className="max-w-[68ch] space-y-8"
                        >
                            {/* PROJECT TYPE FIELDSET */}
                            <fieldset className="m-0 min-w-0 border-0 p-0">
                                <legend className="float-left mr-4 mb-3 p-0 font-mono text-[12px] uppercase tracking-[0.02em] text-muted">
                                    Project type
                                </legend>
                                <div
                                    id="contact-type-error"
                                    aria-live="polite"
                                    className="mb-3 min-h-[18px] font-mono text-[12px] tracking-[0.02em] text-fg"
                                >
                                    {typeError ? (
                                        <span className="inline-flex items-center gap-2 underline decoration-accent underline-offset-4">
                                            <span
                                                aria-hidden="true"
                                                className="inline-block h-2 w-2 shrink-0 bg-accent"
                                            />
                                            <span>Pick a project type first</span>
                                        </span>
                                    ) : null}
                                </div>

                                <div className="clear-left flex flex-wrap gap-2.5">
                                    {scopeOptions.map((option) => {
                                        const isChecked =
                                            projectType === option.key;
                                        return (
                                            <label
                                                key={option.key}
                                                className="inline-flex min-h-[44px] max-w-full items-center"
                                            >
                                                <input
                                                    ref={(el) => {
                                                        radioRefs.current[
                                                            option.key
                                                        ] = el;
                                                    }}
                                                    type="radio"
                                                    name="projectType"
                                                    value={option.key}
                                                    checked={isChecked}
                                                    aria-describedby={
                                                        typeError
                                                            ? "contact-type-error"
                                                            : undefined
                                                    }
                                                    onChange={() => {
                                                        setProjectType(
                                                            option.key
                                                        );
                                                        projectTypeRef.current =
                                                            option.key;
                                                        setTypeError(false);
                                                    }}
                                                    className="peer sr-only"
                                                />
                                                <span className="chip-control inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-[10px] border border-hair bg-surface px-3.5 py-2 text-left font-sans text-[14px] sm:text-[15px] font-medium leading-[1.3] text-fg transition-colors duration-150 hover:border-rule hover:bg-surface-2 peer-checked:border-rule peer-checked:bg-accent peer-checked:text-on-accent peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent [overflow-wrap:anywhere]">
                                                    <span
                                                        aria-hidden="true"
                                                        className={`h-2 w-2 shrink-0 bg-on-accent ${
                                                            isChecked
                                                                ? pulse?.key === option.key
                                                                    ? "chip-square-pulse inline-block"
                                                                    : "chip-square-in inline-block"
                                                                : "hidden"
                                                        }`}
                                                        key={
                                                            pulse?.key === option.key
                                                                ? `p${pulse.n}`
                                                                : "s"
                                                        }
                                                    />
                                                    <span>{option.label}</span>
                                                </span>
                                            </label>
                                        );
                                    })}
                                </div>
                            </fieldset>

                            {/* TIMELINE FIELDSET */}
                            <fieldset className="m-0 min-w-0 border-0 p-0">
                                <legend className="mb-3 p-0 font-mono text-[12px] uppercase tracking-[0.02em] text-muted">
                                    Timeline
                                </legend>
                                <div className="flex flex-wrap gap-2.5">
                                    {TIMELINE_OPTIONS.map((option) => {
                                        const isChecked = timeline === option;
                                        return (
                                            <label
                                                key={option}
                                                className="inline-flex min-h-[44px] items-center"
                                            >
                                                <input
                                                    type="radio"
                                                    name="timeline"
                                                    value={option}
                                                    checked={isChecked}
                                                    onChange={() =>
                                                        setTimeline(option)
                                                    }
                                                    className="peer sr-only"
                                                />
                                                <span className="chip-control inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-hair bg-surface px-3.5 py-2 font-sans text-[14px] sm:text-[15px] font-medium leading-[1.3] text-fg transition-colors duration-150 hover:border-rule hover:bg-surface-2 peer-checked:border-rule peer-checked:bg-accent peer-checked:text-on-accent peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                                                    <span
                                                        aria-hidden="true"
                                                        className={`h-2 w-2 shrink-0 bg-on-accent ${
                                                            isChecked
                                                                ? "chip-square-in inline-block"
                                                                : "hidden"
                                                        }`}
                                                    />
                                                    <span>{option}</span>
                                                </span>
                                            </label>
                                        );
                                    })}
                                </div>
                            </fieldset>

                            {/* NOTES TEXTAREA */}
                            <div className="min-w-0">
                                <label
                                    htmlFor="contact-notes"
                                    className="mb-2 block font-mono text-[12px] uppercase tracking-[0.02em] text-muted"
                                >
                                    Anything else?
                                </label>
                                <textarea
                                    id="contact-notes"
                                    name="notes"
                                    autoComplete="off"
                                    rows={4}
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    placeholder="Share links, goals, or features you already have in mind."
                                    className="block w-full rounded-[10px] border border-hair bg-surface px-3.5 py-2.5 font-sans text-[15px] leading-[1.55] text-fg placeholder:text-muted focus:border-rule"
                                />
                            </div>

                            {/* FORM ACTIONS */}
                            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                                <Magnetic className="w-full sm:w-auto">
                                <button
                                    type="submit"
                                    className="btn btn-primary w-full sm:w-auto"
                                >
                                    {submitting ? (
                                        <span
                                            key="opening"
                                            className="label-blur-in"
                                        >
                                            Opening your email app…
                                        </span>
                                    ) : (
                                        <BtnLabel>Email this brief</BtnLabel>
                                    )}
                                </button>
                                </Magnetic>
                                <button
                                    type="button"
                                    onClick={handleRequestCall}
                                    className="btn btn-secondary w-full sm:w-auto"
                                >
                                    <BtnLabel>Request a call</BtnLabel>
                                </button>
                            </div>

                            {/* MAILTO STATUS & COPY FALLBACK */}
                            <div aria-live="polite" className="min-h-0">
                                {mailtoOpened ? (
                                    <div className="flex flex-col gap-3 border border-hair bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
                                        <p className="m-0 font-sans text-[14px] sm:text-[15px] leading-[1.5] text-fg [overflow-wrap:anywhere]">
                                            Your email app should open now. If it didn&apos;t, write to{" "}
                                            <span
                                                ref={emailTextRef}
                                                className="font-mono text-[13px] select-all text-fg underline decoration-hair underline-offset-4"
                                            >
                                                {CONTACT_EMAIL}
                                            </span>
                                        </p>
                                        <div className="flex shrink-0 items-center gap-3">
                                            <button
                                                type="button"
                                                onClick={handleCopyEmail}
                                                className="btn btn-secondary btn-sm shrink-0"
                                            >
                                                <BtnLabel>
                                                    {copyState === "copied"
                                                        ? "Copied"
                                                        : "Copy email"}
                                                </BtnLabel>
                                            </button>
                                            {copyState === "fallback" ? (
                                                <span className="font-mono text-[12px] text-muted">
                                                    Address selected
                                                </span>
                                            ) : null}
                                        </div>
                                    </div>
                                ) : null}
                            </div>
                        </form>

                        {/* SOCIALS */}
                        <div className="mt-12 border-t border-hair pt-6">
                            <p className="m-0 mb-3 font-mono text-[12px] uppercase tracking-[0.02em] text-muted">
                                Elsewhere
                            </p>
                            <ul className="m-0 flex list-none flex-wrap items-center gap-x-6 gap-y-2 p-0">
                                {SOCIAL_LINKS.map((social) => (
                                    <li key={social.name}>
                                        <a
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-link font-mono text-[12px] sm:text-[13px]"
                                        >
                                            <span className="link-underline">{social.name}</span>
                                            <span aria-hidden="true" className="ext-arrow">↗</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <footer className="mt-12 flex flex-col gap-3 border-t border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="m-0 font-mono text-[12px] sm:text-[13px] tracking-[0.02em] text-muted">
                        © 2026 Sachidananda Mallick
                    </p>
                    <a
                        href="#main"
                        onClick={handleBackToTop}
                        className="btn-link w-fit font-mono text-[12px] sm:text-[13px]"
                    >
                        <span className="link-underline">Back to top</span>
                    </a>
                </footer>
                <FooterWordmark />
            </div>
        </section>
    );
}
