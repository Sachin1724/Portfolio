import type { ReactNode } from "react";
import BtnArrow from "./BtnArrow";

interface VenomBtnProps {
    href: string;
    children: ReactNode;
    className?: string;
    ariaLabel?: string;
}

// Blob = [left %, size px, hover drip distance px, delay ms]
const BLOBS: [number, number, number, number][] = [
    [14, 12, 14, 0],
    [38, 16, 20, 60],
    [62, 11, 12, 30],
    [84, 14, 17, 90],
];

/**
 * Symbiote-style pill: black liquid body run through an SVG goo filter, drips and
 * white eyes on hover. Own implementation (CSS + one SVG filter), no canvas.
 */
export default function VenomBtn({ href, children, className = "", ariaLabel }: VenomBtnProps) {
    return (
        <a
            href={href}
            aria-label={ariaLabel}
            className={`venom group relative inline-flex h-11 shrink-0 items-center gap-2.5 rounded-full px-5 font-body text-[14px] font-medium leading-none text-paper no-underline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--focus)] ${className}`.trim()}
        >
            <svg aria-hidden="true" width="0" height="0" className="absolute">
                <defs>
                    <filter id="venom-goo" x="-20%" y="-60%" width="140%" height="240%" colorInterpolationFilters="sRGB">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b" />
                        <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" />
                    </filter>
                </defs>
            </svg>

            <span aria-hidden="true" className="absolute inset-0 [filter:url(#venom-goo)]">
                <span className="absolute inset-0 rounded-full bg-[#050505]" />
                {BLOBS.map(([left, size, drip, delay]) => (
                    <span
                        key={left}
                        className="venom-blob absolute top-1/2 rounded-full bg-[#050505]"
                        style={
                            {
                                left: `${left}%`,
                                width: size,
                                height: size,
                                "--drip": `${drip}px`,
                                transitionDelay: `${delay}ms`,
                            } as React.CSSProperties
                        }
                    />
                ))}
            </span>
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full border border-white/25 transition-colors duration-200 group-hover:border-white/60" />

            <svg
                aria-hidden="true"
                viewBox="0 0 30 12"
                className="venom-eyes relative h-3 w-[30px] shrink-0 fill-paper"
            >
                <path d="M1 9 L12 1 L11 10 Z" />
                <path d="M29 9 L18 1 L19 10 Z" />
            </svg>
            <span className="relative">{children}</span>
            <BtnArrow />
        </a>
    );
}
