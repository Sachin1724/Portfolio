import type React from "react";

/**
 * Line-art illustrations for the sector tiles. Strokes use currentColor (the tile's ink), fills use the
 * light blue family, so they read on light and dark grounds. Gentle idle loops live in globals.css (.art-*),
 * and stop under reduced motion.
 */
export type SectorKind = "health" | "realestate" | "ai" | "shop" | "landing" | "webapp";

const S = { stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const LINE = { ...S, fill: "none" };
const SOFT = "var(--tone-soft, #CFEAF2)";
const BLUE = "var(--tone, #304B8E)";
const SKY = "var(--tone-mid, #83D7EA)";

function Health() {
    return (
        <>
            {/* ECG line runs in from the left */}
            <path className="art-ecg" d="M4 112 H34 l6 -16 l7 30 l7 -22 l5 8 H78" {...LINE} stroke={BLUE} />
            {/* Main block */}
            <rect x="84" y="56" width="104" height="96" rx="3" fill={SOFT} {...S} />
            <rect x="188" y="92" width="44" height="60" rx="3" {...S} fill="var(--surface-2)" />
            {/* Sign with cross */}
            <g className="art-beat" style={{ transformOrigin: "136px 34px" }}>
                <circle cx="136" cy="34" r="16" fill={BLUE} />
                <path d="M136 25 V43 M127 34 H145" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
            </g>
            <path d="M136 50 V56" {...LINE} />
            {/* Windows */}
            {[0, 1, 2].map((r) =>
                [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={96 + c * 22} y={68 + r * 20} width="14" height="11" rx="2" fill="var(--panel)" {...S} strokeWidth={1.5} />)
            )}
            {[0, 1].map((r) => <rect key={`w${r}`} x="200" y={102 + r * 18} width="20" height="10" rx="2" fill="var(--panel)" {...S} strokeWidth={1.5} />)}
            {/* Door */}
            <path d="M124 152 V132 a12 12 0 0 1 24 0 V152" fill={SKY} {...S} />
            <path d="M136 132 V152" {...LINE} strokeWidth={1.5} />
            <path d="M60 152 H250" {...LINE} />
            {/* Little tree */}
            <circle cx="66" cy="136" r="10" fill={SOFT} {...S} />
            <path d="M66 146 V152" {...LINE} />
        </>
    );
}

function RealEstate() {
    return (
        <>
            {/* Crane mast and jib */}
            <path d="M196 152 V22 M206 152 V22" {...LINE} />
            {[0, 1, 2, 3, 4, 5].map((i) => (
                <path key={i} d={`M196 ${152 - i * 22} L206 ${130 - i * 22}`} {...LINE} strokeWidth={1.5} />
            ))}
            <path d="M120 22 H236 M196 22 L206 8 L216 22" {...LINE} />
            <rect x="222" y="22" width="14" height="14" fill={BLUE} stroke="currentColor" strokeWidth="2" />
            {/* Hook carrying a floor slab, bobbing */}
            <g className="art-hook">
                <path d="M150 22 V58" {...LINE} strokeWidth={1.5} />
                <path d="M144 58 h12 M150 58 v4" {...LINE} />
                <path d="M138 62 L150 62 L162 62" {...LINE} strokeWidth={1.5} />
                <rect x="126" y="64" width="48" height="8" rx="1" fill={SKY} {...S} />
            </g>
            {/* Finished floors */}
            <rect x="64" y="96" width="92" height="56" rx="2" fill={SOFT} {...S} />
            {[0, 1].map((r) =>
                [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={74 + c * 20} y={106 + r * 20} width="12" height="10" rx="1.5" fill="var(--panel)" {...S} strokeWidth={1.5} />)
            )}
            {/* Scaffold above */}
            <path d="M64 96 V60 M156 96 V60 M64 78 H156 M64 60 H156" {...LINE} strokeDasharray="4 5" />
            <path d="M64 78 L156 60 M64 60 L156 78" {...LINE} strokeWidth={1} strokeDasharray="3 5" />
            <path d="M30 152 H250" {...LINE} />
            {/* Sale flag */}
            <path d="M40 152 V114" {...LINE} />
            <path d="M40 114 h24 l-6 8 l6 8 h-24" fill={BLUE} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </>
    );
}

function Ai() {
    const layers = [
        [40, 70, 100],
        [26, 56, 86, 116],
        [55, 95],
    ];
    const xs = [40, 110, 180];
    return (
        <>
            {layers.slice(0, -1).map((col, li) =>
                col.flatMap((y1) =>
                    layers[li + 1].map((y2) => <path key={`${li}-${y1}-${y2}`} d={`M${xs[li]} ${y1} L${xs[li + 1]} ${y2}`} {...LINE} strokeWidth={1} opacity={0.45} />)
                )
            )}
            {layers.map((col, li) =>
                col.map((y, i) => (
                    <circle
                        key={`${li}-${y}`}
                        className="art-node"
                        style={{ animationDelay: `${li * 0.35 + i * 0.12}s`, transformOrigin: `${xs[li]}px ${y}px` }}
                        cx={xs[li]}
                        cy={y}
                        r={li === 1 ? 9 : 8}
                        fill={li === 2 ? BLUE : SOFT}
                        {...S}
                    />
                ))
            )}
        </>
    );
}

function Shop() {
    return (
        <>
            {/* Bag */}
            <g className="art-bob">
                <path d="M120 58 h60 l6 70 h-72 z" fill={SOFT} {...S} />
                <path d="M134 66 v-10 a16 16 0 0 1 32 0 v10" {...LINE} />
                <circle cx="150" cy="96" r="10" fill={BLUE} />
                <path d="M146 96 l3 3 l6 -6" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            {/* Cart */}
            <path d="M36 92 h14 l12 44 h52 l10 -32 H56" {...LINE} />
            <rect x="66" y="108" width="16" height="16" rx="2" fill={SKY} {...S} strokeWidth={1.5} />
            <rect x="86" y="112" width="14" height="12" rx="2" fill="var(--surface-2)" {...S} strokeWidth={1.5} />
            <circle cx="70" cy="146" r="6" fill="var(--panel)" {...S} />
            <circle cx="108" cy="146" r="6" fill="var(--panel)" {...S} />
            {/* Price tag */}
            <g className="art-swing" style={{ transformOrigin: "214px 52px" }}>
                <path d="M214 52 v10" {...LINE} strokeWidth={1.5} />
                <path d="M200 62 h28 v24 l-14 10 l-14 -10 z" fill="var(--panel)" {...S} />
                <path d="M207 74 h14 M207 81 h9" {...LINE} strokeWidth={1.5} />
            </g>
        </>
    );
}

function Landing() {
    return (
        <>
            <rect x="20" y="20" width="200" height="132" rx="10" fill="var(--panel)" {...S} />
            <path d="M20 40 H220" {...LINE} />
            {[34, 46, 58].map((x) => <circle key={x} cx={x} cy="30" r="3.5" fill="currentColor" opacity="0.35" />)}
            <rect x="38" y="56" width="96" height="10" rx="5" fill="currentColor" opacity="0.85" />
            <rect x="38" y="74" width="70" height="8" rx="4" fill="currentColor" opacity="0.3" />
            <rect x="148" y="54" width="56" height="56" rx="8" fill={SOFT} {...S} strokeWidth={1.5} />
            <path d="M156 100 l14 -16 l10 10 l8 -8 l10 14" {...LINE} strokeWidth={1.5} />
            <rect className="art-cta" x="38" y="94" width="62" height="20" rx="10" fill={BLUE} />
            {/* Cursor travels to the button and clicks */}
            <g className="art-cursor">
                <path d="M0 0 L0 18 L5 13 L9 22 L12 21 L8 12 L15 12 Z" fill="var(--panel)" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            </g>
            <circle className="art-ripple" cx="78" cy="104" r="12" fill="none" stroke={SKY} strokeWidth="2" />
        </>
    );
}

function WebApp() {
    return (
        <>
            <rect x="16" y="18" width="224" height="134" rx="10" fill="var(--panel)" {...S} />
            <rect x="16" y="18" width="46" height="134" rx="10" fill={SOFT} {...S} />
            {[42, 60, 78, 96].map((y, i) => <rect key={y} x="26" y={y} width={i === 0 ? 26 : 20} height="6" rx="3" fill="currentColor" opacity={i === 0 ? 0.8 : 0.3} />)}
            <rect x="74" y="30" width="70" height="30" rx="6" fill="var(--panel)" {...S} strokeWidth={1.5} />
            <rect x="152" y="30" width="76" height="30" rx="6" fill={SKY} {...S} strokeWidth={1.5} />
            <path d="M84 50 l10 -8 l10 5 l12 -9 l14 6" {...LINE} strokeWidth={1.5} stroke={BLUE} />
            {[0, 1, 2, 3, 4, 5].map((i) => (
                <rect
                    key={i}
                    className="art-bar"
                    style={{ animationDelay: `${i * 0.15}s`, transformOrigin: `${84 + i * 24}px 140px` }}
                    x={78 + i * 24}
                    y={140 - [34, 52, 28, 62, 44, 70][i]}
                    width="14"
                    height={[34, 52, 28, 62, 44, 70][i]}
                    rx="3"
                    fill={i === 5 ? BLUE : SOFT}
                    {...S}
                    strokeWidth={1.5}
                />
            ))}
        </>
    );
}

const ART: Record<SectorKind, () => React.ReactElement> = { health: Health, realestate: RealEstate, ai: Ai, shop: Shop, landing: Landing, webapp: WebApp };

export default function SectorArt({ kind, className = "" }: { kind: SectorKind; className?: string }) {
    const Art = ART[kind];
    return (
        <svg viewBox="0 0 256 160" className={`sector-art pointer-events-none select-none text-fg ${className}`} aria-hidden="true" focusable="false">
            <Art />
        </svg>
    );
}
