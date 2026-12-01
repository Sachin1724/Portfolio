"use client";

import { useRef, useState } from "react";
import { useContent } from "./ContentProvider";
import Counter from "./Counter";
import SectionRail from "./SectionRail";
import SectionRule from "./SectionRule";
import SplitText from "./SplitText";
import ToolIcon from "./ToolIcon";

const SHOW_TOOL_ICONS = false;

const TOOL_CATEGORY_LABELS: Record<string, string> = {
    "Frontend Development": "Frontend",
};

type TabId = "tools" | "kit" | "competitions";

interface CompetitionEntry {
    event: string;
    result: string;
}

// TODO owner to confirm IIT Bhubaneswar
const UNCONFIRMED_COMPETITIONS: CompetitionEntry[] = [
    { event: "IIT Bhubaneswar", result: "Attended" },
];

const COMPETITIONS: CompetitionEntry[] = [
    { event: "BPUT hackathon", result: "3rd position" },
    { event: "Trident hackathon", result: "Selected" },
    {
        event: "PMEC IEEE Edge AI national level hackathon",
        result: "4th position",
    },
];

function sanitizeDashes(text: string): string {
    return text.replace(/\u2014/g, "-");
}

/**
 * Split-console stat index with WAI-ARIA keyboard tablist and real-data panels.
 */
export default function StatIndex() {
    const { skills: SKILL_CATEGORIES, equipment: EQUIPMENT } = useContent();
    const [activeTab, setActiveTab] = useState<TabId>("tools");
    const [seen, setSeen] = useState<Set<TabId>>(() => new Set(["tools"]));
    const [focusedCategory, setFocusedCategory] = useState<string | null>(null);
    const [expandedKit, setExpandedKit] = useState<string | null>(null);
    const [brokenKitImages, setBrokenKitImages] = useState<
        Record<string, boolean>
    >({});
    const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({
        tools: null,
        kit: null,
        competitions: null,
    });
    const panelRegionRef = useRef<HTMLDivElement>(null);

    const totalTools = SKILL_CATEGORIES.reduce(
        (sum, category) => sum + category.skills.length,
        0
    );

    const tabs: Array<{ id: TabId; label: string; meta?: number }> = [
        {
            id: "tools",
            label: "TOOLS",
            meta: totalTools,
        },
        {
            id: "kit",
            label: "KIT",
            meta: EQUIPMENT.length,
        },
        {
            id: "competitions",
            label: "COMPETITIONS",
            meta: COMPETITIONS.length,
        },
    ];

    const showTab = (id: TabId) => {
        setActiveTab(id);
        setSeen((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
    };

    const selectTab = (id: TabId, scrollMobile = false) => {
        showTab(id);
        if (
            scrollMobile &&
            typeof window !== "undefined" &&
            window.innerWidth < 1024
        ) {
            panelRegionRef.current?.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                    .matches
                    ? "auto"
                    : "smooth",
                block: "nearest",
            });
        }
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
        const nextTab = tabs[nextIndex];
        showTab(nextTab.id);
        tabRefs.current[nextTab.id]?.focus();
    };

    return (
        <section
            id="stats"
            data-ground="paper"
            aria-labelledby="stats-heading"
            className="bg-[var(--bg)] text-[var(--fg)]"
        >
            <div className="swiss-container py-24 lg:py-36">
                <div className="swiss-grid items-start">
                    <SectionRail index="07" label="Index" />

                    <div className="swiss-content">
                        <div id="stats-heading" tabIndex={-1}>
                            <SplitText
                                tag="h2"
                                text="INDEX"
                                textAlign="left"
                                splitType="chars"
                                effect="rise"
                                mask
                                duration={0.9}
                                delay={22}
                                threshold={0.2}
                                rootMargin="-40px"
                                className="display-mask font-display text-d1 uppercase text-ink tracking-[0.01em] block pb-[0.14em]"
                            />
                        </div>

                        <p className="lede">
                            Tools I use, my kit and hackathon results.
                        </p>

                    <div
                        data-ground="ink"
                        className="mt-10 sm:mt-12 border border-ink bg-ink text-paper"
                    >
                        <div className="flex items-center justify-between gap-4 border-b border-paper/25 px-4 py-2 font-mono text-[12px] text-graphite-ink">
                            <span aria-hidden="true">
                                <span className="text-lime-ink">$</span> index --tab{" "}
                                <span className="text-paper">
                                    {activeTab}
                                </span>
                                <span className="ml-1 inline-block h-[1em] w-[0.6ch] translate-y-[0.15em] bg-lime" />
                            </span>
                            <span aria-hidden="true">build log</span>
                        </div>
                        <div className="p-4 sm:p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                        <div
                            role="tablist"
                            aria-label="Index categories"
                            aria-orientation="vertical"
                            className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2 lg:gap-0 lg:border-t lg:border-paper/40"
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
                                        id={`tab-${tab.id}`}
                                        aria-selected={isActive}
                                        aria-controls={`panel-${tab.id}`}
                                        tabIndex={isActive ? 0 : -1}
                                        onClick={() => selectTab(tab.id, true)}
                                        onKeyDown={(e) =>
                                            handleTabKeyDown(e, index)
                                        }
                                        className={`stat-tab-btn text-left min-h-[56px] px-3 py-3 lg:px-0 lg:py-4 border lg:border-0 lg:border-b border-paper/40 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 cursor-pointer bg-transparent ${
                                            ""
                                        }${
                                            isActive
                                                ? "border-b-2 border-b-lime lg:border-b-2 lg:border-b-lime text-paper"
                                                : "text-graphite-ink"
                                        }`}
                                    >
                                        <span className="stat-tab-label font-display text-[1.0625rem] sm:text-[1.3125rem] leading-[0.98] tracking-[0.005em] uppercase flex items-center gap-2">
                                            {isActive ? (
                                                <span
                                                    aria-hidden="true"
                                                    className="inline-block w-1.5 h-1.5 bg-lime shrink-0"
                                                />
                                            ) : null}
                                            <span
                                                className={
                                                    isActive
                                                        ? "text-paper"
                                                        : "text-graphite-ink"
                                                }
                                            >
                                                {tab.label}
                                            </span>
                                        </span>
                                        {tab.meta !== undefined ? (
                                            <span className="font-mono text-[12px] text-graphite-ink tabular-nums">
                                                {seen.has(tab.id) ? (
                                                    <Counter
                                                        value={tab.meta}
                                                        fontSize="12px"
                                                        fade={0.2}
                                                        duration={1.2}
                                                    />
                                                ) : (
                                                    tab.meta
                                                )}
                                            </span>
                                        ) : null}
                                    </button>
                                );
                            })}
                        </div>

                        <div
                            ref={panelRegionRef}
                            className="lg:col-span-8 min-w-0 border-t border-paper/40 pt-6 lg:border-t-0 lg:pt-0"
                        >
                            {/* TOOLS PANEL */}
                            <div
                                role="tabpanel"
                                id="panel-tools"
                                aria-labelledby="tab-tools"
                                hidden={activeTab !== "tools"}
                            >
                                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                                    {SKILL_CATEGORIES.map((category) => {
                                        const isHighlighted =
                                            focusedCategory === category.title;
                                        return (
                                            <div
                                                key={category.title}
                                                className="min-w-0"
                                            >
                                                <h4
                                                    className={`font-body text-[15px] font-medium min-h-[2rem] flex items-end pb-2 border-b transition-opacity duration-150 ${
                                                        isHighlighted
                                                            ? "text-paper border-paper/40"
                                                            : "text-paper border-paper/40"
                                                    }`}
                                                >
                                                    {TOOL_CATEGORY_LABELS[category.title] ??
                                                        category.title}
                                                </h4>

                                                <ul className="mt-3 space-y-2.5 m-0 p-0 list-none">
                                                    {category.skills.map(
                                                        (skill) => (
                                                            <li
                                                                key={skill.name}
                                                                onMouseEnter={() =>
                                                                    setFocusedCategory(
                                                                        category.title
                                                                    )
                                                                }
                                                                onMouseLeave={() =>
                                                                    setFocusedCategory(
                                                                        null
                                                                    )
                                                                }
                                                                onFocus={() =>
                                                                    setFocusedCategory(
                                                                        category.title
                                                                    )
                                                                }
                                                                onBlur={() =>
                                                                    setFocusedCategory(
                                                                        null
                                                                    )
                                                                }
                                                                className={`flex items-center ${
                                                                    SHOW_TOOL_ICONS
                                                                        ? "gap-2.5 "
                                                                        : ""
                                                                }font-body text-sm text-paper min-w-0`}
                                                            >
                                                                {SHOW_TOOL_ICONS ? (
                                                                    <ToolIcon
                                                                        name={
                                                                            skill.name
                                                                        }
                                                                    />
                                                                ) : null}
                                                                <span className="min-w-0 [overflow-wrap:anywhere]">
                                                                    {skill.name}
                                                                </span>
                                                            </li>
                                                        )
                                                    )}
                                                </ul>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* KIT PANEL */}
                            <div
                                role="tabpanel"
                                id="panel-kit"
                                aria-labelledby="tab-kit"
                                hidden={activeTab !== "kit"}
                            >
                                <ul className="m-0 p-0 list-none divide-y divide-paper/30 border-t border-paper/40">
                                    {EQUIPMENT.map((item, idx) => {
                                        const kitKey = `${item.type}-${item.model}`;
                                        const panelId = `kit-panel-${idx}`;
                                        const isOpen = expandedKit === kitKey;
                                        const isImageBroken =
                                            Boolean(brokenKitImages[kitKey]) ||
                                            !item.image;

                                        return (
                                            <li key={kitKey}>
                                                <button
                                                    type="button"
                                                    aria-expanded={isOpen}
                                                    aria-controls={panelId}
                                                    onClick={() =>
                                                        setExpandedKit((prev) =>
                                                            prev === kitKey
                                                                ? null
                                                                : kitKey
                                                        )
                                                    }
                                                    className="ledger-row-btn w-full min-h-[52px] py-3.5 text-left grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[9rem_minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 bg-transparent border-0 p-0 cursor-pointer"
                                                >
                                                    <span className="font-mono text-meta uppercase text-graphite-ink">
                                                        {item.type}
                                                    </span>
                                                    <span className="ledger-row-title font-display text-[1.0625rem] sm:text-[1.3125rem] uppercase text-paper leading-[1.0] tracking-[0.005em] min-w-0 [overflow-wrap:anywhere]">
                                                        {item.model}
                                                    </span>
                                                    <span className="font-mono text-meta uppercase text-graphite-ink">
                                                        {isOpen ? "-" : "+"}
                                                    </span>
                                                </button>

                                                <div
                                                    id={panelId}
                                                    className="accordion-panel"
                                                    data-open={isOpen}
                                                >
                                                    <div
                                                        className={`accordion-inner ${
                                                            isOpen
                                                                ? "visible"
                                                                : "invisible"
                                                        }`}
                                                        aria-hidden={!isOpen}
                                                    >
                                                        <div className="pb-5 pt-2 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                                                            <div className="sm:col-span-4">
                                                                {isImageBroken ? (
                                                                    <div className="w-full aspect-[4/3] bg-ink text-paper border border-paper/40 p-3 flex items-center justify-center text-center">
                                                                        <span className="font-display text-[1rem] leading-[1.0] tracking-[0.005em] uppercase [overflow-wrap:anywhere]">
                                                                            {
                                                                                item.model
                                                                            }
                                                                        </span>
                                                                    </div>
                                                                ) : (
                                                                    <div className="w-full aspect-[4/3] border border-paper/40 overflow-hidden bg-ink">
                                                                        <img
                                                                            src={
                                                                                item.image
                                                                            }
                                                                            alt={
                                                                                item.model
                                                                            }
                                                                            loading="lazy"
                                                                            onError={() =>
                                                                                setBrokenKitImages(
                                                                                    (
                                                                                        prev
                                                                                    ) => ({
                                                                                        ...prev,
                                                                                        [kitKey]:
                                                                                            true,
                                                                                    })
                                                                                )
                                                                            }
                                                                            className="w-full h-full object-cover"
                                                                        />
                                                                    </div>
                                                                )}
                                                            </div>

                                                            <div className="sm:col-span-8 min-w-0">
                                                                <p className="font-body text-sm text-paper [overflow-wrap:anywhere]">
                                                                    {item.usage}
                                                                </p>
                                                                {item.specs &&
                                                                item.specs
                                                                    .length >
                                                                    0 ? (
                                                                    <ul className="mt-3 space-y-1 m-0 p-0 list-none font-body text-sm text-graphite-ink">
                                                                        {item.specs.map(
                                                                            (
                                                                                spec
                                                                            ) => (
                                                                                <li
                                                                                    key={
                                                                                        spec
                                                                                    }
                                                                                    className="[overflow-wrap:anywhere]"
                                                                                >
                                                                                    {sanitizeDashes(
                                                                                        spec
                                                                                    )}
                                                                                </li>
                                                                            )
                                                                        )}
                                                                    </ul>
                                                                ) : null}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>

                            {/* COMPETITIONS PANEL */}
                            <div
                                role="tabpanel"
                                id="panel-competitions"
                                aria-labelledby="tab-competitions"
                                hidden={activeTab !== "competitions"}
                            >
                                <ul className="m-0 p-0 list-none divide-y divide-paper/30 border-t border-paper/40">
                                    {COMPETITIONS.map((comp, idx) => (
                                        <li
                                            key={comp.event}
                                            className="py-4 grid grid-cols-1 sm:grid-cols-[3rem_minmax(0,1fr)_auto] items-baseline gap-2 sm:gap-4"
                                        >
                                            <span className="font-mono text-meta uppercase text-graphite-ink tabular-nums">
                                                {String(idx + 1).padStart(
                                                    2,
                                                    "0"
                                                )}
                                            </span>
                                            <span className="font-display text-[1.0625rem] sm:text-[1.3125rem] uppercase text-paper leading-[1.0] tracking-[0.005em] min-w-0 [overflow-wrap:anywhere]">
                                                {comp.event}
                                            </span>
                                            <span className="font-body text-[15px] text-graphite-ink">
                                                {comp.result}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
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
