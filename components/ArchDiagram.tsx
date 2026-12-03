"use client";

import gsap from "gsap";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { prefersReducedMotion, registerSwissMotion } from "@/lib/motion";
import { showToast } from "@/lib/toast";

registerSwissMotion();

type Tab = "diagram" | "source";
type Status = "loading" | "ready" | "error";

let renderQueue: Promise<unknown> = Promise.resolve();

const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/**
 * Diagram / Source tabs. Mermaid is imported here only (client, on demand), rendered with
 * securityLevel "strict", themed from the site tokens and re-rendered when the theme flips.
 */
export default function ArchDiagram({ lr, tb }: { lr: string; tb: string }) {
    const uid = useId().replace(/:/g, "");
    const hostRef = useRef<HTMLDivElement>(null);
    const [tab, setTab] = useState<Tab>("diagram");
    const [status, setStatus] = useState<Status>("loading");
    const [narrow, setNarrow] = useState<boolean | null>(null);
    const [themeKey, setThemeKey] = useState(0);
    const source = narrow ? tb : lr;
    const dirKey = narrow ? "tb" : "lr";

    // direction follows the viewport; theme changes bump themeKey
    useEffect(() => {
        const mq = window.matchMedia("(max-width: 639px)");
        const sync = () => setNarrow(mq.matches);
        sync();
        mq.addEventListener("change", sync);
        const bump = () => setThemeKey((k) => k + 1);
        const mo = new MutationObserver(bump);
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
        const dark = window.matchMedia("(prefers-color-scheme: dark)");
        dark.addEventListener("change", bump);
        return () => {
            mq.removeEventListener("change", sync);
            mo.disconnect();
            dark.removeEventListener("change", bump);
        };
    }, []);

    useEffect(() => {
        const host = hostRef.current;
        if (!host || narrow === null) return;
        let cancelled = false;
        let tween: gsap.core.Timeline | null = null;
        let io: IntersectionObserver | null = null;
        let teardown: (() => void) | null = null;

        (async () => {
            try {
                const mermaid = (await import("mermaid")).default;
                const sans = getComputedStyle(document.body).fontFamily;
                // mermaid is not safe to run concurrently, so renders queue up
                const run = renderQueue.then(() => {
                    if (cancelled) return { svg: "" };
                    mermaid.initialize({
                        startOnLoad: false,
                        securityLevel: "strict",
                        theme: "base",
                        fontFamily: sans,
                        themeCSS: ".node rect, .node polygon { rx: 8px; ry: 8px; }",
                        flowchart: { htmlLabels: true, curve: "basis", useMaxWidth: true, padding: 10, nodeSpacing: narrow ? 8 : 28, rankSpacing: narrow ? 36 : 44 },
                        themeVariables: {
                            background: css("--bg"),
                            primaryColor: css("--surface"),
                            primaryBorderColor: css("--rule"),
                            primaryTextColor: css("--fg"),
                            secondaryColor: css("--surface-2"),
                            tertiaryColor: css("--bg"),
                            lineColor: css("--muted"),
                            textColor: css("--fg"),
                            edgeLabelBackground: css("--bg"),
                            clusterBkg: "transparent",
                            clusterBorder: css("--hair"),
                            fontFamily: sans,
                        themeCSS: ".node rect, .node polygon { rx: 8px; ry: 8px; }",
                            fontSize: "16px",
                        },
                    });
                    // transitions skew mermaid's size measurements (breaks the layout under reduced motion)
                    const freeze = document.createElement("style");
                    freeze.textContent = "*,*::before,*::after{transition:none!important;animation:none!important}";
                    document.head.appendChild(freeze);
                    return mermaid
                        .render(`arch-${uid}-${themeKey}-${dirKey}`, source)
                        .finally(() => freeze.remove());
                });
                renderQueue = run.catch(() => undefined);
                const { svg } = await run;
                if (!svg) return;
                if (cancelled) return;
                host.innerHTML = svg;
                const svgEl = host.querySelector("svg");
                if (svgEl) {
                    svgEl.removeAttribute("height");
                    svgEl.style.width = "100%";
                    svgEl.style.maxWidth = `${Math.round(svgEl.viewBox.baseVal.width * 1.2)}px`;
                    svgEl.setAttribute("role", "img");
                    svgEl.setAttribute("aria-label", "Architecture diagram. The same flow is listed below.");
                }
                setStatus("ready");

                const edges = Array.from(host.querySelectorAll<SVGPathElement>(".edgePaths path"));
                // edges given an id in the source (eN@-->) are the main path
                edges.forEach((p) => {
                    if (/-e\d+$/.test(p.id)) p.classList.add("main");
                });
                const main = edges.filter((p) => p.classList.contains("main"));
                const reduced = prefersReducedMotion();

                // node hover: border goes accent (CSS), related edges highlight
                const onOver = (e: Event) => {
                    const g = (e.target as Element).closest(".node");
                    if (!g) return;
                    const r = g.getBoundingClientRect();
                    const near = (pt: DOMPoint) => pt.x > r.left - 6 && pt.x < r.right + 6 && pt.y > r.top - 6 && pt.y < r.bottom + 6;
                    edges.forEach((p) => {
                        const m = p.getScreenCTM();
                        if (!m) return;
                        const len = p.getTotalLength();
                        const a = p.getPointAtLength(0);
                        const z = p.getPointAtLength(len);
                        if (near(new DOMPoint(a.x, a.y).matrixTransform(m)) || near(new DOMPoint(z.x, z.y).matrixTransform(m))) {
                            p.classList.add("hot");
                        }
                    });
                };
                const onOut = () => edges.forEach((p) => p.classList.remove("hot"));
                if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                    host.addEventListener("pointerover", onOver);
                    host.addEventListener("pointerout", onOut);
                }
                teardown = () => {
                    host.removeEventListener("pointerover", onOver);
                    host.removeEventListener("pointerout", onOut);
                };

                if (reduced) return;

                // draw the edges in path order, then let the main path flow
                const lens = edges.map((p) => p.getTotalLength());
                edges.forEach((p, i) => {
                    p.style.strokeDasharray = `${lens[i]}`;
                    p.style.strokeDashoffset = `${lens[i]}`;
                });
                tween = gsap.timeline({
                    onComplete: () => {
                        edges.forEach((p) => {
                            p.style.strokeDasharray = "";
                            p.style.strokeDashoffset = "";
                        });
                        main.forEach((p) => p.classList.add("flowing"));
                    },
                });
                edges.forEach((p, i) => {
                    tween!.to(p, { strokeDashoffset: 0, duration: 0.5, ease: "swissOut" }, i * 0.12);
                });
                // the flowing dash pauses while the diagram is off-screen
                io = new IntersectionObserver(([en]) => {
                    host.dataset.paused = en.isIntersecting ? "false" : "true";
                });
                io.observe(host);
            } catch {
                if (!cancelled) setStatus("error");
            }
        })();

        return () => {
            cancelled = true;
            tween?.kill();
            io?.disconnect();
            teardown?.();
        };
    }, [source, themeKey, narrow, dirKey, uid]);

    const copy = useCallback(async () => {
        try {
            await navigator.clipboard.writeText(source);
            showToast("Mermaid source copied");
        } catch {
            showToast("Copy failed, select the text instead");
        }
    }, [source]);

    const onKey = (e: React.KeyboardEvent) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "Home" && e.key !== "End") return;
        e.preventDefault();
        const next: Tab = tab === "diagram" ? "source" : "diagram";
        setTab(next);
        document.getElementById(`${uid}-tab-${next}`)?.focus();
    };

    const tabs: { id: Tab; label: string }[] = [
        { id: "diagram", label: "Diagram" },
        { id: "source", label: "Source" },
    ];

    const sourceBlock = (
        <div className="overflow-hidden rounded-[18px] border border-rule bg-surface">
            <div className="flex items-center justify-between border-b border-hair px-4">
                <span className="font-mono text-[12px] tracking-[0.02em] text-muted">Mermaid flowchart, lanes {narrow ? "TB" : "LR"}</span>
                <button type="button" onClick={copy} className="btn btn-secondary">
                    Copy
                </button>
            </div>
            <pre
                tabIndex={0}
                className="m-0 overflow-x-auto p-4 font-mono text-[13px] leading-[1.6] text-fg"
            >
                <code>{source}</code>
            </pre>
        </div>
    );

    return (
        <div>
            <div role="tablist" aria-label="Diagram or source" onKeyDown={onKey} className="relative flex border-b border-rule">
                {tabs.map((t) => (
                    <button
                        key={t.id}
                        id={`${uid}-tab-${t.id}`}
                        role="tab"
                        type="button"
                        aria-selected={tab === t.id}
                        aria-controls={`${uid}-panel-${t.id}`}
                        tabIndex={tab === t.id ? 0 : -1}
                        onClick={() => setTab(t.id)}
                        className={`arch-tab min-h-[44px] px-4 font-mono text-[13px] tracking-[0.02em] ${
                            tab === t.id ? "text-fg" : "text-muted"
                        }`}
                        data-active={tab === t.id}
                    >
                        {t.label}
                    </button>
                ))}
            </div>

            <div
                role="tabpanel"
                id={`${uid}-panel-diagram`}
                aria-labelledby={`${uid}-tab-diagram`}
                hidden={tab !== "diagram"}
                className="mt-6"
            >
                {status === "error" ? (
                    <div>
                        <p className="m-0 mb-3 font-mono text-[13px] text-muted">Diagram could not render, here is the source.</p>
                        {sourceBlock}
                    </div>
                ) : (
                    <div className={`relative rounded-[14px] border border-hair bg-bg p-2 sm:p-8 ${status === "loading" ? "min-h-[200px]" : ""}`}>
                        {status === "loading" ? (
                            <p className="m-0 font-mono text-[13px] text-muted" role="status">
                                Drawing diagram…
                            </p>
                        ) : null}
                        <div ref={hostRef} className="arch-diagram" data-paused="false" />
                    </div>
                )}
            </div>

            <div
                role="tabpanel"
                id={`${uid}-panel-source`}
                aria-labelledby={`${uid}-tab-source`}
                hidden={tab !== "source"}
                className="mt-6"
            >
                {sourceBlock}
            </div>
        </div>
    );
}
