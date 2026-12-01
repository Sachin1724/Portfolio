"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { useContent } from "./ContentProvider";
import { parseEmbed } from "@/lib/embed";
import type { Project } from "@/types";
import BtnArrow from "./BtnArrow";
import PixelTransition from "./PixelTransition";
import { BtnGhost, BtnRec } from "./Btn";
import SectionRail from "./SectionRail";
import SectionRule from "./SectionRule";
import SplitText from "./SplitText";
import VideoDialog from "./VideoDialog";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const BRIEF_MAILTO =
    "mailto:sachinmallickff.19@gmail.com?subject=Project%20Brief%20-%20Sachin%20Dada";


const POSTER_TREATMENTS = [
    {
        fillClass: "bg-lime text-[#111111]",
        titleClass: "text-ink",
        metaClass: "text-ink",
        arrowClass: "text-ink",
        hairline: false,
    },
    {
        fillClass: "bg-paper text-ink",
        titleClass: "text-ink",
        metaClass: "text-ink/80",
        arrowClass: "text-ink",
        hairline: false,
    },
    {
        fillClass: "bg-ink text-paper",
        titleClass: "text-paper",
        metaClass: "text-paper/85",
        arrowClass: "text-paper",
        hairline: true,
    },
] as const;

function hasProjectImage(project: Project): boolean {
    return Boolean((project.image || project.thumbnail)?.trim());
}

function getProjectRole(category: string): "EDIT" | "BUILD" {
    return category === "media" ? "EDIT" : "BUILD";
}

function getProjectFormat(project: Project): string {
    if (project.tags && project.tags.length > 0) {
        return project.tags[0];
    }
    if (project.category === "media") {
        return "MEDIA";
    }
    return "WEB APP";
}

function getPrimaryLink(project: Project): { url: string; label: string } | null {
    const url =
        project.live_url ||
        project.link ||
        project.video_url ||
        project.github_url;
    if (!url) return null;

    const lower = url.toLowerCase();
    if (lower.includes("youtu.be") || lower.includes("youtube.com")) {
        return { url, label: "Watch" };
    }
    if (lower.includes("instagram.com")) {
        return { url, label: "Watch" };
    }
    if (lower.includes("github.com")) {
        return { url, label: "Source" };
    }
    return { url, label: "Visit" };
}

function getDestinationLabel(url: string): string {
    const lower = url.toLowerCase();
    if (lower.includes("youtu.be") || lower.includes("youtube.com")) {
        return "YouTube";
    }
    if (lower.includes("instagram.com")) {
        return "Instagram";
    }
    if (lower.includes("github.com")) {
        return "GitHub";
    }
    try {
        return new URL(url).hostname.replace(/^www\./, "");
    } catch {
        return "external site";
    }
}

function getAllLinks(project: Project): Array<{ url: string; label: string }> {
    const links: Array<{ url: string; label: string }> = [];
    if (project.live_url) {
        links.push({ url: project.live_url, label: "Open live site" });
    }
    if (project.link) {
        const lower = project.link.toLowerCase();
        const label =
            lower.includes("youtu")
                ? "Watch on YouTube"
                : lower.includes("instagram")
                  ? "View on Instagram"
                  : "Open project link";
        links.push({ url: project.link, label });
    }
    if (project.video_url && project.video_url !== project.link) {
        links.push({ url: project.video_url, label: "Watch video" });
    }
    if (project.github_url) {
        links.push({ url: project.github_url, label: "View source on GitHub" });
    }
    return links;
}

function getHost(url: string): string {
    try {
        return new URL(url).hostname.replace(/^www\./, "");
    } catch {
        return "";
    }
}

/** Source face: only fields that exist on the project object, shown as a JSON-like block. */
function SourceBlock({ project, large }: { project: Project; large?: boolean }) {
    const link = getPrimaryLink(project);
    const host = link ? getHost(link.url) : "";
    const stack = (project.tech_stack ?? []).slice(0, 3);
    const rows: Array<[string, string]> = [
        ["title", project.title],
        ["format", getProjectFormat(project)],
        ["role", getProjectRole(project.category)],
    ];
    if (stack.length > 0) rows.push(["stack", stack.join(", ")]);
    if (host) rows.push(["link", host]);
    return (
        <div
            className={`flex h-full w-full flex-col justify-center gap-1 bg-ink p-3 pb-14 text-left font-mono text-paper ${
                large ? "text-[12px] lg:p-5 lg:pb-5" : "text-[11px] lg:text-[12px]"
            } leading-[1.35]`}
        >
            <span className="text-lime-ink">{"{"}</span>
            {rows.map(([key, value]) => (
                <span key={key} className="block pl-3 [overflow-wrap:anywhere] line-clamp-3">
                    <span className="text-graphite-ink">{`"${key}": `}</span>
                    {JSON.stringify(value)}
                </span>
            ))}
            <span className="text-lime-ink">{"}"}</span>
        </div>
    );
}

function getFanAngle(
    index: number,
    count: number,
    maxStep: number,
    maxSpread = 72
): number {
    if (count <= 1) return 0;
    const step = Math.min(maxStep, maxSpread / (count - 1));
    return (index - (count - 1) / 2) * step;
}

function getFanZIndex(index: number, count: number): number {
    const center = (count - 1) / 2;
    const dist = Math.abs(index - center);
    return Math.round(count - dist) + 1;
}

/**
 * Selected work fan gallery and accessible project index ledger with SSR fallback,
 * /api/projects sync, and keyboard-accessible expandable rows.
 */
export default function Work() {
    const sectionRef = useRef<HTMLElement>(null);
    const { projects: content } = useContent();
    const projects: Project[] = [...content.MEDIA_PROJECTS, ...content.DEV_PROJECTS];
    const [expandedKey, setExpandedKey] = useState<string | null>(null);
    const [video, setVideo] = useState<{ url: string; title: string } | null>(null);

    // Watch links for YouTube/Instagram open the in-page player; every other link behaves as before.
    const watch = (e: React.MouseEvent<HTMLAnchorElement>, url: string, title: string) => {
        if (!parseEmbed(url)) return;
        e.preventDefault();
        setVideo({ url, title });
    };
    const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

    const projectsWithKeys = projects.map((project, index) => ({
        project,
        rowKey: `${project.category}-${project.id}-${index}`,
    }));
    const fanItems = [...projectsWithKeys]
        .sort(
            (a, b) =>
                Number(hasProjectImage(b.project)) -
                Number(hasProjectImage(a.project))
        )
        .slice(0, 9);
    const lgCount = fanItems.length;
    const mdCount = Math.min(lgCount, 7);
    const fanKey = fanItems.map(({ rowKey }) => rowKey).join("|");

    useGSAP(
        () => {
            const section = sectionRef.current;
            if (!section) return;

            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.from(".work-hairline", {
                    scaleX: 0,
                    transformOrigin: "left",
                    duration: 0.5,
                    stagger: 0.04,
                    ease: "power4.out",
                    scrollTrigger: {
                        trigger: ".work-ledger",
                        start: "top 85%",
                        once: true,
                    },
                });
            });
        },
        { scope: sectionRef }
    );

    useGSAP(
        () => {
            const section = sectionRef.current;
            if (!section || lgCount === 0) return;

            const mm = gsap.matchMedia();
            const fanBreakpoints = [
                {
                    query: "(prefers-reduced-motion: no-preference) and (min-width: 640px) and (max-width: 767px)",
                    count: mdCount,
                    maxStep: 12,
                },
                {
                    query: "(prefers-reduced-motion: no-preference) and (min-width: 768px) and (max-width: 1023px)",
                    count: mdCount,
                    maxStep: 13,
                },
                {
                    query: "(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (max-width: 1279px)",
                    count: lgCount,
                    maxStep: 14,
                },
                {
                    query: "(prefers-reduced-motion: no-preference) and (min-width: 1280px)",
                    count: lgCount,
                    maxStep: 15,
                },
            ];

            for (const bp of fanBreakpoints) {
                mm.add(bp.query, () => {
                    const slots = gsap.utils
                        .toArray<HTMLElement>(".work-fan-slot", section)
                        .slice(0, bp.count);
                    if (slots.length === 0) return;

                    gsap.fromTo(
                        slots,
                        { rotation: 0, y: 120, opacity: 0 },
                        {
                            rotation: (index) =>
                                getFanAngle(index, bp.count, bp.maxStep),
                            y: 0,
                            opacity: 1,
                            duration: 0.9,
                            ease: "expo.out",
                            stagger: { each: 0.06, from: "center" },
                            scrollTrigger: {
                                trigger: ".work-fan-stage",
                                start: "top 70%",
                                once: true,
                            },
                        }
                    );

                    gsap.fromTo(
                        ".work-fan-arc",
                        { rotation: -3 },
                        {
                            rotation: 3,
                            ease: "none",
                            scrollTrigger: {
                                trigger: section,
                                start: "top bottom",
                                end: "bottom top",
                                scrub: 0.6,
                            },
                        }
                    );
                });
            }

            mm.add(
                "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (min-width: 1024px)",
                () => {
                    const stage = section.querySelector<HTMLElement>(
                        ".work-fan-stage"
                    );
                    const tilt = section.querySelector<HTMLElement>(
                        ".work-fan-tilt"
                    );
                    if (!stage || !tilt) return;

                    const tiltX = gsap.quickTo(tilt, "rotationX", {
                        duration: 0.6,
                        ease: "power3.out",
                    });
                    const tiltY = gsap.quickTo(tilt, "rotationY", {
                        duration: 0.6,
                        ease: "power3.out",
                    });

                    const handlePointerMove = (event: PointerEvent) => {
                        if (event.pointerType === "touch") return;
                        const rect = stage.getBoundingClientRect();
                        if (rect.width === 0 || rect.height === 0) return;
                        const nx = Math.max(
                            -1,
                            Math.min(
                                1,
                                ((event.clientX - rect.left) / rect.width) * 2 -
                                    1
                            )
                        );
                        const ny = Math.max(
                            -1,
                            Math.min(
                                1,
                                ((event.clientY - rect.top) / rect.height) * 2 -
                                    1
                            )
                        );
                        tiltX(-ny * 6);
                        tiltY(nx * 8);
                    };

                    const handlePointerLeave = () => {
                        tiltX(0);
                        tiltY(0);
                    };

                    stage.addEventListener("pointermove", handlePointerMove, {
                        passive: true,
                    });
                    stage.addEventListener("pointerleave", handlePointerLeave);

                    return () => {
                        stage.removeEventListener(
                            "pointermove",
                            handlePointerMove
                        );
                        stage.removeEventListener(
                            "pointerleave",
                            handlePointerLeave
                        );
                        gsap.set(tilt, { clearProps: "transform" });
                    };
                }
            );
        },
        { scope: sectionRef, dependencies: [fanKey], revertOnUpdate: true }
    );

    const mediaCount = projects.filter((p) => p.category === "media").length;
    const devCount = projects.length - mediaCount;
    const ledeText = `${mediaCount} ${mediaCount === 1 ? "edit" : "edits"} and ${devCount} web ${devCount === 1 ? "build" : "builds"}, newest first.`;
    const statusText = `${projects.length} entries`;

    const toggleRow = (rowKey: string) => {
        setExpandedKey((prev) => (prev === rowKey ? null : rowKey));
    };

    const markImageBroken = (rowKey: string) => {
        setBrokenImages((prev) => ({ ...prev, [rowKey]: true }));
    };

    const jumpToLedgerRow = (rowKey: string) => {
        setExpandedKey(rowKey);
        const rowEl = document.getElementById(`work-row-${rowKey}`);
        if (!rowEl) return;
        const reduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        rowEl.scrollIntoView({
            behavior: reduced ? "auto" : "smooth",
            block: "center",
        });
    };

    const renderTileContent = (
        project: Project,
        rowKey: string,
        index: number
    ) => {
        const formatLabel = getProjectFormat(project);
        const imageSrc = project.image || project.thumbnail;
        const imageBroken = Boolean(brokenImages[rowKey]) || !imageSrc;

        if (!imageBroken) {
            return (
                <>
                    <img
                        src={imageSrc}
                        alt=""
                        loading="lazy"
                        onError={() => markImageBroken(rowKey)}
                        className="absolute inset-0 h-full w-full object-cover object-center"
                    />
                    <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 bg-gradient-to-b from-ink via-ink/85 to-transparent pt-3.5 px-3.5 pb-8 lg:pt-4 lg:px-4 lg:pb-10 text-left"
                    >
                        <span className="block font-display text-[22px] sm:text-[17px] md:text-[19px] lg:text-[21px] xl:text-[24px] leading-[1.0] tracking-[0.005em] uppercase text-paper line-clamp-3 [overflow-wrap:anywhere]">
                            {project.title}
                        </span>
                    </div>
                    <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/80 to-transparent pt-8 pb-3.5 px-3.5 lg:pt-10 lg:pb-4 lg:px-4 text-left"
                    >
                        <span className="block font-body text-[13px] leading-tight text-paper/85">
                            {formatLabel}
                        </span>
                    </div>
                </>
            );
        }

        const treatment = POSTER_TREATMENTS[index % POSTER_TREATMENTS.length];

        return (
            <div
                aria-hidden="true"
                className={`relative flex h-full w-full flex-col justify-between p-4 lg:p-5 text-left ${treatment.fillClass}`}
            >
                {treatment.hairline ? (
                    <span className="pointer-events-none absolute inset-[10px] rounded-[10px] border border-lime" />
                ) : null}
                <span
                    className={`relative z-10 font-display text-[31px] sm:text-[21px] md:text-[24px] lg:text-[27px] xl:text-[31px] leading-[0.95] tracking-[0.005em] uppercase line-clamp-4 [overflow-wrap:anywhere] ${treatment.titleClass}`}
                >
                    {project.title}
                </span>
                <div className="relative z-10 flex items-center justify-between gap-2 pt-2">
                    <span
                        className={`font-body text-[13px] font-medium leading-tight ${treatment.metaClass}`}
                    >
                        {formatLabel}
                    </span>
                    <BtnArrow className={`w-3 h-3 ${treatment.arrowClass}`} />
                </div>
            </div>
        );
    };

    const renderEditBayTile = (
        project: Project,
        rowKey: string,
        index: number,
        mobile: boolean
    ) => {
        const primaryLink = getPrimaryLink(project);
        const destination = primaryLink
            ? getDestinationLabel(primaryLink.url)
            : null;
        const actionClass =
            "absolute bottom-2 right-2 z-10 inline-flex min-h-[44px] items-center gap-1.5 border border-paper/50 bg-ink px-3 font-mono text-[12px] uppercase text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime";
        const action = primaryLink ? (
            <a
                href={primaryLink.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => watch(e, primaryLink.url, project.title)}
                aria-label={`${project.title}, ${primaryLink.label} on ${destination} (opens in new tab)`}
                className={actionClass}
            >
                <span>{primaryLink.label}</span>
                <BtnArrow className="h-3 w-3" />
            </a>
        ) : (
            <button
                type="button"
                onClick={() => jumpToLedgerRow(rowKey)}
                aria-label={`${project.title}, view project details in list`}
                className={actionClass}
            >
                <span>Details</span>
                <BtnArrow className="h-3 w-3" />
            </button>
        );
        return (
            <PixelTransition
                trigger={mobile ? "click" : "hover"}
                gridSize={mobile ? 8 : 12}
                pixelColor="#111111"
                animationStepDuration={0.35}
                aspectRatio="4/5"
                className="!h-full !w-full !max-w-none rounded-[16px] border border-paper/15 bg-ink"
                firstContent={
                    <div className="relative h-full w-full">
                        {renderTileContent(project, rowKey, index)}
                        {action}
                    </div>
                }
                secondContent={
                    <div className="relative h-full w-full">
                        <SourceBlock project={project} />
                        {action}
                    </div>
                }
            />
        );
    };

    const hasFanTiles = fanItems.length > 0;
    const actionButtons = (
        <>
            <BtnRec href={BRIEF_MAILTO} className="w-full sm:w-auto">
                Send a project brief
            </BtnRec>
            <BtnGhost href="#work-list" className="w-full sm:w-auto">
                Full project list
            </BtnGhost>
        </>
    );

    return (
        <section
            ref={sectionRef}
            id="work"
            data-ground="ink"
            aria-labelledby="work-heading"
            className="relative bg-[var(--bg)] text-[var(--fg)] overflow-x-clip"
        >
            <div className="relative z-10 swiss-container py-16 sm:py-24 lg:py-36">
                <div className="swiss-grid items-start">
                    <SectionRail index="03" label="Work" inverted />

                    <div className="swiss-content min-w-0">
                        <div id="work-heading" tabIndex={-1}>
                            <SplitText
                                tag="h2"
                                text="SELECTED WORK"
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

                        <p className="lede">{ledeText}</p>
                        <p className="sr-only" aria-live="polite">
                            {statusText}
                        </p>
                    </div>

                    {hasFanTiles ? (
                        <div className="col-span-full min-w-0 mt-8 sm:mt-12 lg:mt-14">
                            <div className="work-fan-stage relative sm:h-[340px] md:h-[380px] lg:h-[450px] xl:h-[530px] sm:overflow-hidden">
                                <div className="sm:hidden -mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-4 no-scrollbar pb-2">
                                    {fanItems.map(({ project, rowKey }, index) => {
                                        return (
                                            <div
                                                key={`mob-${rowKey}`}
                                                className="relative shrink-0 w-[72vw] max-w-[300px] aspect-[4/5] snap-center"
                                            >
                                                {renderEditBayTile(
                                                    project,
                                                    rowKey,
                                                    index,
                                                    true
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="work-fan-tilt hidden sm:block absolute inset-0">
                                    <div className="work-fan-arc absolute inset-0">
                                        {fanItems.map(({ project, rowKey }, index) => {
                                            const angleSm =
                                                index < mdCount
                                                    ? getFanAngle(index, mdCount, 12)
                                                    : 0;
                                            const angleMd =
                                                index < mdCount
                                                    ? getFanAngle(index, mdCount, 13)
                                                    : 0;
                                            const angleLg = getFanAngle(
                                                index,
                                                lgCount,
                                                14
                                            );
                                            const angleXl = getFanAngle(
                                                index,
                                                lgCount,
                                                15
                                            );
                                            const zLg = getFanZIndex(index, lgCount);
                                            const zMd =
                                                index < mdCount
                                                    ? getFanZIndex(index, mdCount)
                                                    : 1;
                                            const fanDist = Math.abs(
                                                index - (lgCount - 1) / 2
                                            );
                                            const visibilityClass =
                                                index >= 7 ? "hidden lg:block" : "block";
                                            const slotStyle = {
                                                "--fan-angle-sm": `${angleSm}deg`,
                                                "--fan-angle-md": `${angleMd}deg`,
                                                "--fan-angle-lg": `${angleLg}deg`,
                                                "--fan-angle-xl": `${angleXl}deg`,
                                                "--fan-z-md": zMd,
                                                "--fan-z-lg": zLg,
                                                "--fan-dist": fanDist,
                                            } as CSSProperties;
                                            return (
                                                <div
                                                    key={`fan-${rowKey}`}
                                                    style={slotStyle}
                                                    className={`work-fan-slot ${visibilityClass} absolute left-1/2 bottom-[124px] md:bottom-[140px] lg:bottom-[184px] xl:bottom-[220px] w-[148px] md:w-[168px] lg:w-[188px] xl:w-[220px] -ml-[74px] md:-ml-[84px] lg:-ml-[94px] xl:-ml-[110px] aspect-[4/5]`}
                                                >
                                                    <div className="work-fan-tile relative block h-full w-full">
                                                        {renderEditBayTile(
                                                            project,
                                                            rowKey,
                                                            index,
                                                            false
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 sm:mt-4 lg:mt-2 xl:-mt-8 relative z-20 flex flex-col sm:flex-row items-stretch sm:items-center sm:justify-center gap-3">
                                {actionButtons}
                            </div>
                        </div>
                    ) : (
                        <div className="swiss-content min-w-0 mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                            {actionButtons}
                        </div>
                    )}

                    <div
                        id="work-list"
                        className="work-ledger swiss-content mt-12 sm:mt-16"
                    >
                        {projects.length === 0 ? (
                            <div className="border-t border-b border-graphite-ink py-8 font-body text-body text-[var(--muted)] [overflow-wrap:anywhere]">
                                No projects listed yet. Check back soon.
                            </div>
                        ) : (
                            <ul className="m-0 p-0 list-none border-t border-graphite-ink">
                                {projectsWithKeys.map(({ project, rowKey }, index) => {
                                    const panelId = `work-panel-${rowKey}`;
                                    const isExpanded = expandedKey === rowKey;
                                    const numberLabel = String(index + 1).padStart(2, "0");
                                    const formatLabel = getProjectFormat(project);
                                    const roleLabel = getProjectRole(project.category);
                                    const primaryLink = getPrimaryLink(project);
                                    const allLinks = getAllLinks(project);
                                    const imageSrc = project.image || project.thumbnail;
                                    const imageBroken =
                                        Boolean(brokenImages[rowKey]) || !imageSrc;
                                    const chips = [
                                        ...(project.tags ?? []),
                                        ...(project.tech_stack ?? []),
                                    ];

                                    return (
                                        <li
                                            key={rowKey}
                                            id={`work-row-${rowKey}`}
                                            className="relative"
                                        >
                                            <div className="grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1fr)_5rem] items-stretch gap-2 sm:gap-4">
                                                <button
                                                    type="button"
                                                    aria-expanded={isExpanded}
                                                    aria-controls={panelId}
                                                    onClick={() => toggleRow(rowKey)}
                                                    className="ledger-row-btn w-full min-h-[52px] py-3.5 text-left grid grid-cols-[2.25rem_minmax(0,1fr)_auto] sm:grid-cols-[3rem_minmax(0,1fr)_7.5rem_4.5rem_1.5rem] items-baseline gap-x-3 sm:gap-x-4 gap-y-1 cursor-pointer bg-transparent border-0 p-0 text-paper"
                                                >
                                                    <span className="font-mono text-meta uppercase text-paper tabular-nums">
                                                        {numberLabel}
                                                    </span>

                                                    <span className="ledger-row-title font-display text-[1.1875rem] sm:text-[1.3125rem] uppercase leading-[1.0] tracking-[0.005em] text-paper min-w-0 [overflow-wrap:anywhere]">
                                                        {project.title}
                                                    </span>

                                                    <span
                                                        aria-hidden="true"
                                                        className="sm:order-last font-mono text-meta uppercase text-paper"
                                                    >
                                                        {isExpanded ? "-" : "+"}
                                                    </span>

                                                    <span className="col-start-2 sm:col-start-auto flex items-center gap-3 sm:contents font-mono text-meta uppercase text-paper">
                                                        <span>{formatLabel}</span>
                                                        <span className="sm:hidden text-paper">
                                                            /
                                                        </span>
                                                        <span>{roleLabel}</span>
                                                    </span>
                                                </button>

                                                <div className="flex items-center min-h-[52px]">
                                                    {primaryLink ? (
                                                        <a
                                                            href={primaryLink.url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            onClick={(e) => watch(e, primaryLink.url, project.title)}
                                                            aria-label={`${project.title} (${primaryLink.label}, opens in new tab)`}
                                                            className="btn-link btn-sm shrink-0"
                                                        >
                                                            <span>{primaryLink.label}</span>
                                                            <BtnArrow />
                                                        </a>
                                                    ) : (
                                                        <span className="font-body text-[14px] text-[var(--muted)] px-1">
                                                            -
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            <div
                                                id={panelId}
                                                className="accordion-panel"
                                                data-open={isExpanded}
                                            >
                                                <div
                                                    className={`accordion-inner ${
                                                        isExpanded ? "visible" : "invisible"
                                                    }`}
                                                    aria-hidden={!isExpanded}
                                                >
                                                    <div className="pb-6 pt-2 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                                                        <div className="md:col-span-5">
                                                            {isExpanded ? (
                                                            <PixelTransition
                                                                trigger="hover"
                                                                gridSize={12}
                                                                pixelColor="#111111"
                                                                animationStepDuration={0.35}
                                                                aspectRatio="16/9"
                                                                className="!w-full !max-w-none !rounded-none border border-graphite-ink bg-ink"
                                                                firstContent={
                                                                    imageBroken ? (
                                                                        <div className="flex h-full w-full items-center justify-center bg-ink p-4 text-center text-paper">
                                                                            <span className="font-display text-[1.125rem] leading-[1.0] tracking-[0.005em] uppercase text-paper [overflow-wrap:anywhere]">
                                                                                {project.title}
                                                                            </span>
                                                                        </div>
                                                                    ) : (
                                                                        <img
                                                                            src={imageSrc}
                                                                            alt={project.title}
                                                                            loading="lazy"
                                                                            onError={() =>
                                                                                markImageBroken(rowKey)
                                                                            }
                                                                            className="h-full w-full object-cover"
                                                                        />
                                                                    )
                                                                }
                                                                secondContent={
                                                                    <SourceBlock project={project} large />
                                                                }
                                                            />
                                                            ) : null}
                                                        </div>

                                                        <div className="md:col-span-7 flex flex-col gap-4 min-w-0">
                                                            <p className="font-body text-body text-paper max-w-[62ch] [overflow-wrap:anywhere]">
                                                                {project.description}
                                                            </p>

                                                            {chips.length > 0 ? (
                                                                <ul className="flex flex-wrap gap-2 m-0 p-0 list-none">
                                                                    {chips.map((chip) => (
                                                                        <li
                                                                            key={chip}
                                                                            className="border border-graphite-ink px-2.5 py-1 font-mono text-meta uppercase text-paper"
                                                                        >
                                                                            {chip}
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            ) : null}

                                                            {allLinks.length > 0 ? (
                                                                <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
                                                                    {allLinks.map((item) => (
                                                                        <a
                                                                            key={item.url}
                                                                            href={item.url}
                                                                            target="_blank"
                                                                            rel="noopener noreferrer"
                                                                            tabIndex={
                                                                                isExpanded ? 0 : -1
                                                                            }
                                                                            className="btn-link"
                                                                        >
                                                                            <span>{item.label}</span>
                                                                            <BtnArrow />
                                                                        </a>
                                                                    ))}
                                                                </div>
                                                            ) : null}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div
                                                aria-hidden="true"
                                                className="work-hairline h-px w-full bg-graphite-ink"
                                            />
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
            <div className="swiss-container">
                <SectionRule ground="ink" />
            </div>
            {video && (
                <VideoDialog
                    embed={parseEmbed(video.url)!}
                    title={video.title}
                    sourceUrl={video.url}
                    onClose={() => setVideo(null)}
                />
            )}
        </section>
    );
}
