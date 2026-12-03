"use client";

import Image from "next/image";
import {
    useCallback,
    useEffect,
    useRef,
    useState,
    type CSSProperties,
} from "react";
import { parseEmbed } from "@/lib/embed";
import {
    finePointer,
    prefersReducedMotion,
    registerSwissMotion,
    subscribeMotionPreferences,
} from "@/lib/motion";
import type { Project } from "@/types";
import { BtnLabel } from "./Btn";
import { useContent } from "./ContentProvider";
import SectionRail from "./SectionRail";
import SplitText from "./SplitText";
import VideoDialog from "./VideoDialog";

registerSwissMotion();

type WorkTab = "dev" | "media";

const PREVIEW_W = 360;
const PREVIEW_H = 225;
const LERP_FACTOR = 0.12;

function getPrimaryLink(project: Project): { url: string; label: string } | null {
    if (project.live_url) return { url: project.live_url, label: "Live" };
    if (project.github_url) return { url: project.github_url, label: "GitHub" };
    if (project.link) return { url: project.link, label: "Visit" };
    if (project.video_url) return { url: project.video_url, label: "Watch" };
    return null;
}

function getAllDevLinks(project: Project): Array<{ url: string; label: string }> {
    const links: Array<{ url: string; label: string }> = [];
    if (project.live_url) links.push({ url: project.live_url, label: "Live" });
    if (project.github_url) links.push({ url: project.github_url, label: "GitHub" });
    if (project.link) links.push({ url: project.link, label: "Visit" });
    return links;
}

function getDestinationLabel(url: string): string {
    const lower = url.toLowerCase();
    if (lower.includes("youtu.be") || lower.includes("youtube.com")) return "Open on YouTube";
    if (lower.includes("instagram.com")) return "Open on Instagram";
    return "Open link";
}

/** Preview sits right of and below the cursor, flipping left or up when it would leave the viewport. */
function clampPreviewPosition(clientX: number, clientY: number): { x: number; y: number } {
    const pad = 16;
    let x = clientX + 24;
    if (x + PREVIEW_W + pad > window.innerWidth) x = clientX - 24 - PREVIEW_W;
    let y = clientY + 16;
    if (y + PREVIEW_H + pad > window.innerHeight) y = clientY - 16 - PREVIEW_H;
    return {
        x: Math.max(pad, x),
        y: Math.max(pad, y),
    };
}

/**
 * 01 / WORK: WAI-ARIA tabbed showcase with sliding underline indicator, Web builds ledger
 * (wipe hover, title shift, index swap, 360x225 lerp+tilt vertical-strip cursor preview),
 * and Video archive grid.
 */
export default function Work() {
    const { projects } = useContent();
    const devProjects = projects.DEV_PROJECTS;
    const mediaProjects = projects.MEDIA_PROJECTS;

    const [activeTab, setActiveTab] = useState<WorkTab>("dev");
    const [hasSwitchedTab, setHasSwitchedTab] = useState(false);
    const [expandedKey, setExpandedKey] = useState<string | null>(null);
    const [video, setVideo] = useState<{ url: string; title: string } | null>(null);
    const [canPreview, setCanPreview] = useState(false);
    const [hasHoveredTable, setHasHoveredTable] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [stripIndex, setStripIndex] = useState(0);
    const [animateStrip, setAnimateStrip] = useState(false);
    const [brokenMedia, setBrokenMedia] = useState<Record<string, boolean>>({});
    const [brokenPreview, setBrokenPreview] = useState<Record<string, boolean>>({});

    const tabListRef = useRef<HTMLDivElement>(null);
    const tabIndicatorRef = useRef<HTMLSpanElement>(null);
    const tabRefs = useRef<Record<WorkTab, HTMLButtonElement | null>>({
        dev: null,
        media: null,
    });

    const previewRef = useRef<HTMLDivElement>(null);
    const targetPos = useRef({ x: 0, y: 0 });
    const currentPos = useRef({ x: 0, y: 0 });
    const currentAngle = useRef(0);
    const isHoveringRef = useRef(false);
    const preloadedRef = useRef(false);
    const rafIdRef = useRef(0);

    const syncTabIndicator = useCallback(() => {
        const list = tabListRef.current;
        const indicator = tabIndicatorRef.current;
        const activeEl = tabRefs.current[activeTab];
        if (!list || !indicator || !activeEl || list.clientWidth === 0) return;

        const scaleX = activeEl.offsetWidth / list.clientWidth;
        indicator.style.transform = `translate3d(${activeEl.offsetLeft}px, 0, 0) scaleX(${scaleX.toFixed(4)})`;
    }, [activeTab]);

    useEffect(() => {
        syncTabIndicator();
        const list = tabListRef.current;
        if (!list || typeof ResizeObserver === "undefined") {
            window.addEventListener("resize", syncTabIndicator);
            return () => window.removeEventListener("resize", syncTabIndicator);
        }
        const ro = new ResizeObserver(syncTabIndicator);
        ro.observe(list);
        window.addEventListener("resize", syncTabIndicator);
        return () => {
            ro.disconnect();
            window.removeEventListener("resize", syncTabIndicator);
        };
    }, [syncTabIndicator]);

    const stopPreviewRaf = useCallback(() => {
        if (rafIdRef.current) {
            cancelAnimationFrame(rafIdRef.current);
            rafIdRef.current = 0;
        }
        if (previewRef.current) {
            previewRef.current.style.willChange = "";
        }
    }, []);

    const wakePreviewRaf = useCallback(() => {
        if (rafIdRef.current || !canPreview) return;

        const tick = () => {
            rafIdRef.current = 0;
            const node = previewRef.current;
            if (!node) return;

            const cur = currentPos.current;
            const tgt = targetPos.current;
            const prevX = cur.x;

            cur.x += (tgt.x - cur.x) * LERP_FACTOR;
            cur.y += (tgt.y - cur.y) * LERP_FACTOR;

            const vx = cur.x - prevX;
            const targetAngle = isHoveringRef.current
                ? Math.max(-6, Math.min(6, vx * 0.45))
                : 0;
            currentAngle.current += (targetAngle - currentAngle.current) * 0.18;

            const settled =
                Math.abs(tgt.x - cur.x) < 0.1 &&
                Math.abs(tgt.y - cur.y) < 0.1 &&
                Math.abs(currentAngle.current) < 0.05;

            if (settled) {
                cur.x = tgt.x;
                cur.y = tgt.y;
                currentAngle.current = 0;
                node.style.transform = `translate3d(${cur.x.toFixed(1)}px, ${cur.y.toFixed(1)}px, 0) rotate(0deg)`;
                node.style.willChange = "";
                return;
            }

            node.style.willChange = "transform";
            node.style.transform = `translate3d(${cur.x.toFixed(1)}px, ${cur.y.toFixed(1)}px, 0) rotate(${currentAngle.current.toFixed(2)}deg)`;
            rafIdRef.current = requestAnimationFrame(tick);
        };

        rafIdRef.current = requestAnimationFrame(tick);
    }, [canPreview]);

    useEffect(() => {
        const sync = () => {
            const allowed = finePointer() && !prefersReducedMotion();
            setCanPreview(allowed);
            if (!allowed) {
                isHoveringRef.current = false;
                setHoveredIndex(null);
                stopPreviewRaf();
            }
        };

        sync();
        const unsubscribe = subscribeMotionPreferences(sync);
        return () => {
            unsubscribe();
            stopPreviewRaf();
        };
    }, [stopPreviewRaf]);

    const preloadPreviewImages = useCallback(() => {
        if (preloadedRef.current) return;
        preloadedRef.current = true;
        setHasHoveredTable(true);
        for (const project of devProjects) {
            const src = project.image?.trim();
            if (src && typeof window !== "undefined") {
                const img = new window.Image();
                img.src = src;
            }
        }
    }, [devProjects]);

    const tabs: Array<{ id: WorkTab; label: string }> = [
        { id: "dev", label: "Web builds" },
        { id: "media", label: "Video archive" },
    ];

    const selectTab = (id: WorkTab) => {
        if (id !== activeTab) {
            setHasSwitchedTab(true);
        }
        setActiveTab(id);
        isHoveringRef.current = false;
        setHoveredIndex(null);
    };

    const handleTabKeyDown = (
        e: React.KeyboardEvent<HTMLButtonElement>,
        currentIndex: number
    ) => {
        let nextIndex: number | null = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
            nextIndex = (currentIndex + 1) % tabs.length;
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
            nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        } else if (e.key === "Home") {
            nextIndex = 0;
        } else if (e.key === "End") {
            nextIndex = tabs.length - 1;
        }

        if (nextIndex === null) return;
        e.preventDefault();
        const nextTab = tabs[nextIndex].id;
        selectTab(nextTab);
        tabRefs.current[nextTab]?.focus();
    };

    const handleRowMouseEnter = (
        index: number,
        e: React.MouseEvent<HTMLLIElement>
    ) => {
        if (!canPreview) return;
        preloadPreviewImages();

        const next = clampPreviewPosition(e.clientX, e.clientY);
        targetPos.current = next;

        const wasOpen = isHoveringRef.current;
        if (!wasOpen) {
            currentPos.current = { ...next };
            currentAngle.current = 0;
            if (previewRef.current) {
                previewRef.current.style.transform = `translate3d(${next.x.toFixed(1)}px, ${next.y.toFixed(1)}px, 0) rotate(0deg)`;
            }
        }

        isHoveringRef.current = true;
        setAnimateStrip(wasOpen);
        setStripIndex(index);
        setHoveredIndex(index);
        wakePreviewRaf();
    };

    const handleRowMouseMove = (e: React.MouseEvent<HTMLLIElement>) => {
        if (!canPreview) return;
        targetPos.current = clampPreviewPosition(e.clientX, e.clientY);
        wakePreviewRaf();
    };

    const handleListMouseLeave = () => {
        isHoveringRef.current = false;
        setHoveredIndex(null);
    };

    return (
        <section
            id="work"
            aria-labelledby="work-heading"
            className="bg-bg text-fg"
        >
            <div className="swiss-container py-16 sm:py-24 lg:py-32">
                <SectionRail index="01" label="Work">
                    <div id="work-heading">
                        <SplitText
                            tag="h2"
                            text="Selected *work*"
                            textAlign="left"
                            splitType="lines"
                            mask
                            from={{ yPercent: 105 }}
                            to={{ yPercent: 0 }}
                            duration={0.6}
                            delay={60}
                            timelineDelay={0.35}
                            ease="swissOut"
                            threshold={0.2}
                            rootMargin="-40px"
                            className="font-display text-h2 tracking-[-0.02em] leading-[0.92] text-fg block w-full"
                        />
                    </div>
                    <p className="lede">
                        Client websites, online stores and web apps, plus an archive of video edits.
                    </p>
                </SectionRail>

                <div className="mt-10 sm:mt-12">
                    <div
                        ref={tabListRef}
                        role="tablist"
                        aria-label="Work categories"
                        className="relative flex items-center gap-6 border-b border-hair"
                    >
                        {tabs.map((tab, index) => {
                            const isActive = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    ref={(el) => {
                                        tabRefs.current[tab.id] = el;
                                    }}
                                    type="button"
                                    role="tab"
                                    id={`work-tab-${tab.id}`}
                                    aria-selected={isActive}
                                    aria-controls={`work-panel-${tab.id}`}
                                    tabIndex={isActive ? 0 : -1}
                                    onClick={() => selectTab(tab.id)}
                                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                                    className={`inline-flex min-h-[44px] items-center gap-2 border-0 bg-transparent px-0 py-2 font-sans text-[15px] font-medium transition-colors duration-150 ${
                                        isActive
                                            ? "text-fg"
                                            : "text-muted hover:text-fg"
                                    }`}
                                >
                                    {isActive ? (
                                        <span
                                            aria-hidden="true"
                                            className="inline-block h-2 w-2 shrink-0 bg-accent"
                                        />
                                    ) : null}
                                    <span>{tab.label}</span>
                                </button>
                            );
                        })}
                        <span
                            ref={tabIndicatorRef}
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left bg-accent"
                            style={{
                                transform: "translate3d(0, 0, 0) scaleX(0)",
                                transition: "transform 240ms var(--ease-out)",
                            }}
                        />
                    </div>

                    {/* WEB BUILDS PANEL */}
                    <div
                        role="tabpanel"
                        id="work-panel-dev"
                        aria-labelledby="work-tab-dev"
                        hidden={activeTab !== "dev"}
                        className={`mt-8 ${hasSwitchedTab ? "tab-panel-fade" : ""}`.trim()}
                    >
                        {devProjects.length === 0 ? (
                            <p className="border-y border-hair py-8 font-sans text-[15px] text-muted">
                                No web builds listed yet.
                            </p>
                        ) : (
                            <div>
                                <div
                                    aria-hidden="true"
                                    className="hidden md:grid md:grid-cols-[4rem_minmax(0,1.2fr)_minmax(0,1.2fr)_minmax(0,1fr)_5.5rem] items-center gap-x-4 border-b border-rule pb-3 font-mono text-[12px] uppercase tracking-[0.02em] text-muted"
                                >
                                    <span>No</span>
                                    <span>Project</span>
                                    <span>Type</span>
                                    <span>Stack</span>
                                    <span className="text-right">Link</span>
                                </div>

                                <ul
                                    onMouseEnter={preloadPreviewImages}
                                    onMouseLeave={handleListMouseLeave}
                                    className="m-0 list-none divide-y divide-hair border-b border-hair p-0"
                                >
                                    {devProjects.map((project, index) => {
                                        const rowKey = `${project.id}-${index}`;
                                        const panelId = `work-panel-row-${rowKey}`;
                                        const isExpanded = expandedKey === rowKey;
                                        const numberLabel = String(index + 1).padStart(2, "0");
                                        const typeLabel =
                                            project.type ||
                                            project.tags?.[0] ||
                                            "Web build";
                                        const stackList = project.tech_stack ?? [];
                                        const stackSummary =
                                            stackList.length > 0
                                                ? stackList.slice(0, 3).join(", ")
                                                : "-";
                                        const primaryLink = getPrimaryLink(project);
                                        const allLinks = getAllDevLinks(project);
                                        const linkStaggerIndex = stackList.length > 0 ? 2 : 1;

                                        return (
                                            <li
                                                key={rowKey}
                                                onMouseEnter={(e) =>
                                                    handleRowMouseEnter(index, e)
                                                }
                                                onMouseMove={handleRowMouseMove}
                                                className="min-w-0"
                                            >
                                                <div className="work-row grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[minmax(0,1fr)_5.5rem] items-stretch gap-x-4">
                                                    <button
                                                        type="button"
                                                        aria-expanded={isExpanded}
                                                        aria-controls={panelId}
                                                        onClick={() =>
                                                            setExpandedKey((prev) =>
                                                                prev === rowKey ? null : rowKey
                                                            )
                                                        }
                                                        className="grid w-full min-h-[56px] grid-cols-[3rem_minmax(0,1fr)] md:grid-cols-[4rem_minmax(0,1.2fr)_minmax(0,1.2fr)_minmax(0,1fr)] items-baseline gap-x-4 gap-y-1 border-0 bg-transparent p-0 py-4 text-left text-fg"
                                                    >
                                                        <span className="work-row-index inline-grid items-center font-mono text-[12px] sm:text-[13px] tracking-[0.02em] text-muted tabular-nums">
                                                            <span
                                                                aria-hidden="true"
                                                                className={`work-row-square col-start-1 row-start-1 inline-block h-2 w-2 shrink-0 bg-accent ${
                                                                    isExpanded
                                                                        ? "opacity-100 scale-100"
                                                                        : "opacity-0 scale-75"
                                                                }`}
                                                            />
                                                            <span
                                                                data-expanded={
                                                                    isExpanded ? "true" : "false"
                                                                }
                                                                className={`work-row-num col-start-1 row-start-1 ${
                                                                    isExpanded
                                                                        ? "pl-4 text-fg font-medium"
                                                                        : ""
                                                                }`}
                                                            >
                                                                {numberLabel}
                                                            </span>
                                                        </span>

                                                        <span className="work-row-title font-sans text-[16px] sm:text-[18px] font-medium leading-[1.3] text-fg min-w-0 [overflow-wrap:anywhere]">
                                                            {project.title}
                                                        </span>

                                                        <span className="col-start-2 md:col-start-auto font-sans text-[14px] sm:text-[15px] leading-[1.4] text-muted min-w-0 [overflow-wrap:anywhere]">
                                                            {typeLabel}
                                                        </span>

                                                        <span className="hidden md:block font-mono text-[12px] tracking-[0.02em] text-muted min-w-0 [overflow-wrap:anywhere]">
                                                            {stackSummary}
                                                        </span>
                                                    </button>

                                                    <div className="flex min-h-[56px] items-center justify-end">
                                                        {primaryLink ? (
                                                            <a
                                                                href={primaryLink.url}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                aria-label={`${project.title} (${primaryLink.label}, opens in new tab)`}
                                                                className="btn-link min-h-[44px] px-1 font-mono text-[12px] sm:text-[13px] whitespace-nowrap"
                                                            >
                                                                <span className="link-underline">
                                                                    {primaryLink.label}
                                                                </span>
                                                                <span
                                                                    aria-hidden="true"
                                                                    className="ext-arrow"
                                                                >
                                                                    ↗
                                                                </span>
                                                            </a>
                                                        ) : (
                                                            <span
                                                                aria-hidden="true"
                                                                className="px-1 font-mono text-[12px] text-muted"
                                                            >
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
                                                        <div className="grid grid-cols-1 gap-6 pb-6 pt-2 md:grid-cols-12 md:pl-[calc(4rem+16px)]">
                                                            <div className="min-w-0 md:col-span-8 flex flex-col gap-4">
                                                                <p
                                                                    style={
                                                                        {
                                                                            "--stagger-i": 0,
                                                                        } as CSSProperties
                                                                    }
                                                                    className="accordion-stagger m-0 max-w-[60ch] font-sans text-[15px] sm:text-[16px] leading-[1.55] text-fg [overflow-wrap:anywhere]"
                                                                >
                                                                    {project.description}
                                                                </p>

                                                                {stackList.length > 0 ? (
                                                                    <ul
                                                                        style={
                                                                            {
                                                                                "--stagger-i": 1,
                                                                            } as CSSProperties
                                                                        }
                                                                        className="accordion-stagger m-0 flex list-none flex-wrap gap-2 p-0"
                                                                    >
                                                                        {stackList.map((tech) => (
                                                                            <li
                                                                                key={tech}
                                                                                className="rounded-[8px] border border-hair bg-surface px-2.5 py-1 font-mono text-[12px] tracking-[0.02em] text-fg"
                                                                            >
                                                                                {tech}
                                                                            </li>
                                                                        ))}
                                                                    </ul>
                                                                ) : null}

                                                                {allLinks.length > 0 ? (
                                                                    <div
                                                                        style={
                                                                            {
                                                                                "--stagger-i":
                                                                                    linkStaggerIndex,
                                                                            } as CSSProperties
                                                                        }
                                                                        className="accordion-stagger flex flex-wrap gap-5 pt-1"
                                                                    >
                                                                        {allLinks.map((item) => (
                                                                            <a
                                                                                key={item.url}
                                                                                href={item.url}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                tabIndex={
                                                                                    isExpanded
                                                                                        ? 0
                                                                                        : -1
                                                                                }
                                                                                className="btn-link font-mono text-[13px]"
                                                                            >
                                                                                <span className="link-underline">
                                                                                    {item.label}
                                                                                </span>
                                                                                <span
                                                                                    aria-hidden="true"
                                                                                    className="ext-arrow"
                                                                                >
                                                                                    ↗
                                                                                </span>
                                                                            </a>
                                                                        ))}
                                                                    </div>
                                                                ) : null}
                                                            </div>

                                                            {project.image ? (
                                                                <div className="md:col-span-4 md:hidden">
                                                                    <div className="max-w-[320px] border border-rule bg-surface-2">
                                                                        <Image
                                                                            src={project.image}
                                                                            alt={project.title}
                                                                            width={320}
                                                                            height={200}
                                                                            unoptimized={
                                                                                !project.image.startsWith(
                                                                                    "/"
                                                                                )
                                                                            }
                                                                            className="block aspect-[16/10] h-auto w-full object-cover"
                                                                        />
                                                                    </div>
                                                                </div>
                                                            ) : null}
                                                        </div>
                                                    </div>
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* VIDEO ARCHIVE PANEL */}
                    <div
                        role="tabpanel"
                        id="work-panel-media"
                        aria-labelledby="work-tab-media"
                        hidden={activeTab !== "media"}
                        className={`mt-8 ${hasSwitchedTab ? "tab-panel-fade" : ""}`.trim()}
                    >
                        {mediaProjects.length === 0 ? (
                            <p className="border-y border-hair py-8 font-sans text-[15px] text-muted">
                                No videos listed yet.
                            </p>
                        ) : (
                            <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2">
                                {mediaProjects.map((project, index) => {
                                    const cardKey = `${project.id}-${index}`;
                                    const imgSrc = project.image || project.thumbnail;
                                    const showFallback = !imgSrc || Boolean(brokenMedia[cardKey]);
                                    const mediaUrl = project.link || project.video_url || "";
                                    const embed = mediaUrl ? parseEmbed(mediaUrl) : null;

                                    return (
                                        <li
                                            key={cardKey}
                                            className="media-card flex min-w-0 flex-col border border-rule bg-surface"
                                        >
                                            <div className="aspect-[16/9] w-full overflow-hidden border-b border-hair bg-surface-2">
                                                {showFallback ? (
                                                    <div className="flex h-full w-full items-center justify-center p-6 text-center">
                                                        <span className="font-display text-[1.25rem] uppercase tracking-[-0.02em] text-fg">
                                                            {project.title}
                                                        </span>
                                                    </div>
                                                ) : (
                                                    <Image
                                                        src={imgSrc}
                                                        alt={project.title}
                                                        width={800}
                                                        height={450}
                                                        unoptimized={!imgSrc.startsWith("/")}
                                                        onError={() =>
                                                            setBrokenMedia((prev) => ({
                                                                ...prev,
                                                                [cardKey]: true,
                                                            }))
                                                        }
                                                        className="media-img block h-full w-full object-cover"
                                                    />
                                                )}
                                            </div>

                                            <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
                                                {project.tags?.[0] ? (
                                                    <span className="font-mono text-[12px] uppercase tracking-[0.02em] text-muted">
                                                        {project.tags[0]}
                                                    </span>
                                                ) : null}

                                                <h3 className="m-0 font-display text-h3 tracking-[-0.02em] text-fg [overflow-wrap:anywhere]">
                                                    {project.title}
                                                </h3>

                                                <p className="m-0 font-sans text-[15px] leading-[1.55] text-muted [overflow-wrap:anywhere]">
                                                    {project.description}
                                                </p>

                                                {mediaUrl ? (
                                                    <div className="mt-auto flex flex-wrap items-center gap-4 pt-2">
                                                        {embed ? (
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    setVideo({
                                                                        url: mediaUrl,
                                                                        title: project.title,
                                                                    })
                                                                }
                                                                className="btn btn-secondary btn-sm"
                                                            >
                                                                <BtnLabel>Play video</BtnLabel>
                                                            </button>
                                                        ) : null}
                                                        <a
                                                            href={mediaUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="btn-link font-mono text-[12px] sm:text-[13px]"
                                                        >
                                                            <span className="link-underline">
                                                                {getDestinationLabel(mediaUrl)}
                                                            </span>
                                                            <span
                                                                aria-hidden="true"
                                                                className="ext-arrow"
                                                            >
                                                                ↗
                                                            </span>
                                                        </a>
                                                    </div>
                                                ) : null}
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                    </div>
                </div>
            </div>

            {canPreview ? (
                <div
                    ref={previewRef}
                    aria-hidden="true"
                    className="pointer-events-none fixed left-0 top-0 z-40 h-[225px] w-[360px]"
                >
                    <div
                        data-open={hoveredIndex !== null ? "true" : "false"}
                        className="work-preview-box h-full w-full overflow-hidden border border-rule bg-surface"
                    >
                        <div
                            style={{
                                transform: `translate3d(0, -${stripIndex * PREVIEW_H}px, 0)`,
                                transition: animateStrip
                                    ? "transform 280ms var(--ease-out)"
                                    : "none",
                            }}
                        >
                            {devProjects.map((project, index) => {
                                const imgSrc = project.image?.trim() || "";
                                const slideKey = `${project.id}-${index}`;
                                const useTypoCard =
                                    !imgSrc || Boolean(brokenPreview[slideKey]);

                                return (
                                    <div
                                        key={slideKey}
                                        className="h-[225px] w-[360px] shrink-0 overflow-hidden"
                                    >
                                        {useTypoCard ? (
                                            <div className="flex h-full w-full flex-col justify-between bg-accent p-6 text-on-accent">
                                                <span className="font-mono text-[12px] uppercase tracking-[0.02em]">
                                                    {project.type || "Web build"}
                                                </span>
                                                <span className="font-display text-[1.75rem] leading-[0.95] tracking-[-0.02em]">
                                                    {project.title}
                                                </span>
                                            </div>
                                        ) : hasHoveredTable ? (
                                            <Image
                                                src={imgSrc}
                                                alt=""
                                                width={PREVIEW_W}
                                                height={PREVIEW_H}
                                                unoptimized={!imgSrc.startsWith("/")}
                                                onError={() =>
                                                    setBrokenPreview((prev) => ({
                                                        ...prev,
                                                        [slideKey]: true,
                                                    }))
                                                }
                                                className="block h-full w-full object-cover"
                                            />
                                        ) : null}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            ) : null}

            {video && parseEmbed(video.url) ? (
                <VideoDialog
                    embed={parseEmbed(video.url)!}
                    title={video.title}
                    sourceUrl={video.url}
                    onClose={() => setVideo(null)}
                />
            ) : null}
        </section>
    );
}
