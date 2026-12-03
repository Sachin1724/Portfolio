"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const KeycapsCanvas = dynamic(() => import("./KeycapsCanvas"), { ssr: false });

const LEGENDS = [
    { l: "", c: 0, r: 0 },
    { l: "⌘", c: 1, r: 0, action: true },
    { l: "K", c: 2, r: 0, action: true, orange: true },
    { l: "S", c: 0, r: 1 },
    { l: "D", c: 1, r: 1 },
    { l: "{ }", c: 2, r: 1 },
    { l: "</>", c: 0, r: 2 },
    { l: "", c: 1, r: 2 },
    { l: "", c: 2, r: 2 },
];

function openMenu() {
    window.dispatchEvent(new CustomEvent("command-menu:open"));
}

/** Flat SVG of the same caps: shown while WebGL loads and when it is unavailable. */
function KeycapsFallback() {
    return (
        <svg
            viewBox="0 0 500 400"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
            data-keycaps-fallback
        >
            {LEGENDS.map((cap) => {
                const x = 40 + cap.c * 140 + cap.r * 22;
                const y = 36 + cap.r * 118;
                return (
                    <g
                        key={`${cap.c}-${cap.r}`}
                        onClick={cap.action ? openMenu : undefined}
                        style={cap.action ? { cursor: "pointer" } : undefined}
                    >
                        <rect
                            x={x}
                            y={y + 8}
                            width="116"
                            height="98"
                            rx="14"
                            fill={cap.orange ? "var(--accent)" : "var(--fg)"}
                            opacity={cap.orange ? 0.78 : 0.7}
                        />
                        <rect
                            x={x}
                            y={y}
                            width="116"
                            height="98"
                            rx="14"
                            fill={cap.orange ? "var(--accent)" : "var(--fg)"}
                        />
                        {cap.l ? (
                            <text
                                x={x + 58}
                                y={y + 49}
                                textAnchor="middle"
                                dominantBaseline="central"
                                fontSize={cap.l.length > 2 ? 30 : cap.l.length > 1 ? 36 : 50}
                                fontWeight={600}
                                fill={cap.orange ? "#111111" : "var(--bg)"}
                                style={{ fontFamily: "var(--font-mono), monospace" }}
                            >
                                {cap.l}
                            </text>
                        ) : null}
                    </g>
                );
            })}
        </svg>
    );
}

/**
 * Hero keycap cluster. Reserves an aspect-ratio box, shows a flat SVG first,
 * then loads the three.js scene after idle (never in the main bundle).
 */
export default function KeycapsScene() {
    const [load, setLoad] = useState(false);
    const [ready, setReady] = useState(false);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        const w = window as Window & {
            requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
            cancelIdleCallback?: (id: number) => void;
        };
        // probe first so a missing WebGL never loads three.js or logs its context error
        const start = () => {
            const probe = document.createElement("canvas");
            const gl = probe.getContext("webgl2") || probe.getContext("webgl");
            if (!gl) {
                setFailed(true);
                return;
            }
            gl.getExtension("WEBGL_lose_context")?.loseContext();
            setLoad(true);
        };
        if (w.requestIdleCallback) {
            const id = w.requestIdleCallback(start, { timeout: 1500 });
            return () => w.cancelIdleCallback?.(id);
        }
        const t = window.setTimeout(start, 600);
        return () => window.clearTimeout(t);
    }, []);

    return (
        <div
            className="relative aspect-[5/4] w-full"
            data-keycaps
            data-state={failed ? "fallback" : ready ? "webgl" : "loading"}
        >
            {!ready ? <KeycapsFallback /> : null}
            {load && !failed ? (
                <KeycapsCanvas onReady={() => setReady(true)} onFail={() => setFailed(true)} />
            ) : null}
        </div>
    );
}
