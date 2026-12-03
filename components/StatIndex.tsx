"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useContent } from "./ContentProvider";
import SectionRail from "./SectionRail";
import SplitText from "./SplitText";

gsap.registerPlugin(CustomEase);
CustomEase.create("swissOut", "0.23,1,0.32,1");

type TabId = "stack" | "kit";

function sanitizeDashes(text: string): string {
    return text.replace(/\u2014/g, "-");
}

/**
 * 05 / STACK: WAI-ARIA tabbed index for Stack and Kit (no Counter).
 */
export default function StatIndex() {
    const { skills: SKILL_CATEGORIES, equipment: EQUIPMENT } = useContent();
    const [activeTab, setActiveTab] = useState<TabId>("stack");
    const [expandedKit, setExpandedKit] = useState<string | null>(null);
    const [brokenKitImages, setBrokenKitImages] = useState<
        Record<string, boolean>
    >({});
    const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({
        stack: null,
        kit: null,
    });

    const [hasSwitchedTab, setHasSwitchedTab] = useState(false);
    const tabListRef = useRef<HTMLDivElement>(null);
    const tabIndicatorRef = useRef<HTMLSpanElement>(null);

    const syncIndicator = useCallback(() => {
        const list = tabListRef.current;
        const indicator = tabIndicatorRef.current;
        const el = tabRefs.current[activeTab];
        if (!list || !indicator || !el || list.clientWidth === 0) return;
        const scaleX = el.offsetWidth / list.clientWidth;
        indicator.style.transform = `translate3d(${el.offsetLeft}px, 0, 0) scaleX(${scaleX.toFixed(4)})`;
    }, [activeTab]);

    useEffect(() => {
        syncIndicator();
        const list = tabListRef.current;
        window.addEventListener("resize", syncIndicator);
        const ro =
            list && typeof ResizeObserver !== "undefined"
                ? new ResizeObserver(syncIndicator)
                : null;
        if (list && ro) ro.observe(list);
        return () => {
            window.removeEventListener("resize", syncIndicator);
            ro?.disconnect();
        };
    }, [syncIndicator]);

    const selectTab = (id: TabId) => {
        if (id !== activeTab) setHasSwitchedTab(true);
        setActiveTab(id);
    };

    const tabs: Array<{ id: TabId; label: string }> = [
        { id: "stack", label: "Stack" },
        { id: "kit", label: "Kit" },
    ];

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

    return (
        <section
            id="stats"
            aria-labelledby="stats-heading"
            className="bg-bg text-fg"
        >
            <div className="swiss-container py-12 sm:py-16 lg:py-20">
                <SectionRail index="06" label="Stack">
                    <div id="stats-heading">
                        <SplitText
                            tag="h2"
                            text="Stack and *kit*"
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
                        Languages, frameworks and hardware I use to build and shoot.
                    </p>
                </SectionRail>

                <div className="swiss-grid mt-8 sm:mt-10">
                    <div className="swiss-content min-w-0">
                        <div
                            ref={tabListRef}
                            role="tablist"
                            aria-label="Stack and kit"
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
                                        id={`tab-${tab.id}`}
                                        aria-selected={isActive}
                                        aria-controls={`panel-${tab.id}`}
                                        tabIndex={isActive ? 0 : -1}
                                        onClick={() => selectTab(tab.id)}
                                        onKeyDown={(e) =>
                                            handleTabKeyDown(e, index)
                                        }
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

                        {/* STACK PANEL */}
                        <div
                            role="tabpanel"
                            id="panel-stack"
                            aria-labelledby="tab-stack"
                            hidden={activeTab !== "stack"}
                            className={`pt-8 ${hasSwitchedTab ? "tab-panel-fade" : ""}`.trim()}
                        >
                            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                                {SKILL_CATEGORIES.map((category) => (
                                    <div key={category.title} className="min-w-0">
                                        <h3 className="m-0 border-b border-hair pb-2 font-mono text-[12px] uppercase tracking-[0.02em] text-muted">
                                            {category.title}
                                        </h3>
                                        <ul className="m-0 mt-3 list-none space-y-2 p-0">
                                            {category.skills.map((skill) => (
                                                <li
                                                    key={skill.name}
                                                    className="ledger-row -mx-2 px-2 font-sans text-[15px] leading-[1.45] text-fg [overflow-wrap:anywhere]"
                                                >
                                                    {skill.name}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* KIT PANEL */}
                        <div
                            role="tabpanel"
                            id="panel-kit"
                            aria-labelledby="tab-kit"
                            hidden={activeTab !== "kit"}
                            className={`pt-6 ${hasSwitchedTab ? "tab-panel-fade" : ""}`.trim()}
                        >
                            <ul className="m-0 list-none divide-y divide-hair border-b border-hair p-0">
                                {EQUIPMENT.map((item, idx) => {
                                    const kitKey = `${item.type}-${item.model}`;
                                    const panelId = `kit-panel-${idx}`;
                                    const isOpen = expandedKit === kitKey;
                                    const imgSrc = item.image?.trim() || "";
                                    const isImageBroken =
                                        Boolean(brokenKitImages[kitKey]) ||
                                        !imgSrc;

                                    return (
                                        <li key={kitKey} className="ledger-row min-w-0">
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
                                                className="grid w-full min-h-[56px] grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 border-0 bg-transparent p-0 py-4 text-left sm:grid-cols-[9rem_minmax(0,1fr)_auto]"
                                            >
                                                <span className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.02em] text-muted">
                                                    <span
                                                        aria-hidden="true"
                                                        className={`inline-block h-2 w-2 shrink-0 ${
                                                            isOpen ? "bg-accent" : ""
                                                        }`}
                                                    />
                                                    <span>{item.type}</span>
                                                </span>

                                                <span className="font-sans text-[16px] sm:text-[18px] font-medium text-fg min-w-0 [overflow-wrap:anywhere]">
                                                    {item.model}
                                                </span>

                                                <span
                                                    aria-hidden="true"
                                                    className="font-mono text-[13px] text-muted"
                                                >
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
                                                    <div className="grid grid-cols-1 items-start gap-6 pb-6 pt-2 sm:grid-cols-12">
                                                        <div className="sm:col-span-4">
                                                            {isImageBroken ? (
                                                                <div className="flex aspect-[4/3] w-full items-center justify-center rounded-[14px] border border-rule bg-surface-2 p-4 text-center">
                                                                    <span className="font-display text-[1rem] uppercase tracking-[-0.02em] text-fg [overflow-wrap:anywhere]">
                                                                        {item.model}
                                                                    </span>
                                                                </div>
                                                            ) : (
                                                                <div className="kit-frame aspect-[4/3] w-full overflow-hidden rounded-[14px] border border-rule bg-surface-2">
                                                                    <Image
                                                                        src={imgSrc}
                                                                        alt={item.model}
                                                                        width={400}
                                                                        height={300}
                                                                        unoptimized={
                                                                            !imgSrc.startsWith("/")
                                                                        }
                                                                        onError={() =>
                                                                            setBrokenKitImages(
                                                                                (prev) => ({
                                                                                    ...prev,
                                                                                    [kitKey]: true,
                                                                                })
                                                                            )
                                                                        }
                                                                        className="kit-image block h-full w-full object-contain"
                                                                    />
                                                                </div>
                                                            )}
                                                        </div>

                                                        <div className="min-w-0 sm:col-span-8">
                                                            <p className="m-0 font-sans text-[15px] leading-[1.55] text-fg [overflow-wrap:anywhere]">
                                                                {item.usage}
                                                            </p>
                                                            {item.specs &&
                                                            item.specs.length > 0 ? (
                                                                <ul className="m-0 mt-3 list-none space-y-1 p-0 font-mono text-[12px] tracking-[0.02em] text-muted">
                                                                    {item.specs.map(
                                                                        (spec) => (
                                                                            <li
                                                                                key={spec}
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
                    </div>
                </div>
            </div>
        </section>
    );
}
