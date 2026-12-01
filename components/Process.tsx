"use client";

import { useContent } from "./ContentProvider";
import SectionRail from "./SectionRail";
import SectionRule from "./SectionRule";
import SplitText from "./SplitText";

/**
 * NLE clip-track workflow section backed by PROCESS_STEPS in lib/constants.ts.
 */
export default function Process() {
    const { process: PROCESS_STEPS } = useContent();
    return (
        <section
            id="process"
            data-ground="paper"
            aria-labelledby="process-heading"
            className="bg-[var(--bg)] text-[var(--fg)]"
        >
            <div className="swiss-container py-24 lg:py-36">
                <div className="swiss-grid items-start">
                <SectionRail
                    index="09"
                    label="Process"
                />

                <div className="swiss-content">
                    <div id="process-heading">
                        <SplitText
                            tag="h2"
                            text="PROCESS"
                            textAlign="left"
                            splitType="chars"
                            effect="rise"
                            mask
                            duration={0.9}
                            delay={22}
                            threshold={0.2}
                            rootMargin="-40px"
                            className="display-mask font-display text-d1 uppercase text-ink mb-10 lg:mb-14 tracking-[0.01em] block pb-[0.14em]"
                        />
                    </div>

                    {/* Desktop: single horizontal step track with unequal widths proportional to description length */}
                    <div className="hidden lg:block">
                        <div className="pb-2 border-b border-ink">
                            <span className="font-body text-[14px] font-medium text-ink">
                                Steps
                            </span>
                        </div>

                        <ol className="flex items-stretch border-b border-l border-ink m-0 p-0 list-none">
                            {PROCESS_STEPS.map((step) => (
                                <li
                                    key={step.num}
                                    style={{
                                        flexGrow: Math.max(step.description.length, 24),
                                        flexBasis: 0,
                                    }}
                                    className="relative border-r border-ink p-5 flex flex-col justify-between min-w-0"
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-ink">
                                            <span className="font-mono text-meta uppercase text-graphite tabular-nums">
                                                CLIP {step.num}
                                            </span>
                                            <span
                                                aria-hidden="true"
                                                className="h-2 w-px bg-ink"
                                            />
                                        </div>

                                        <h3 className="font-display text-[1.25rem] xl:text-[1.375rem] uppercase text-ink leading-[0.98] tracking-[0.005em] mb-3">
                                            {step.title}
                                        </h3>
                                    </div>

                                    <p className="font-body text-body text-graphite">
                                        {step.description}
                                    </p>
                                </li>
                            ))}
                        </ol>
                    </div>

                    {/* Mobile / Tablet: vertical timeline track with left hairline */}
                    <ol className="lg:hidden border-l border-ink m-0 p-0 list-none">
                        {PROCESS_STEPS.map((step) => (
                            <li
                                key={step.num}
                                className="relative pl-5 pb-8 last:pb-0"
                            >
                                <span
                                    aria-hidden="true"
                                    className="absolute left-0 top-2.5 w-3 h-px bg-ink"
                                />
                                <p className="font-mono text-meta uppercase text-graphite tabular-nums mb-1.5">
                                    CLIP {step.num}
                                </p>
                                <h3 className="font-display text-[1.25rem] uppercase text-ink leading-[0.98] tracking-[0.005em] mb-2">
                                    {step.title}
                                </h3>
                                <p className="font-body text-body text-graphite">
                                    {step.description}
                                </p>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
            </div>
            <div className="swiss-container">
                <SectionRule ground="paper" />
            </div>
        </section>
    );
}
