"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
    finePointer,
    prefersReducedMotion,
    subscribeMotionPreferences,
} from "@/lib/motion";

interface MagneticProps {
    children: ReactNode;
    maxOffset?: number;
    lerp?: number;
    className?: string;
}

/**
 * Fine-pointer-only magnetic pull wrapper (max 6px, lerp, single rAF that sleeps when idle).
 * Resets transform and clears will-change on pointer leave, settle, or reduced motion.
 */
export default function Magnetic({
    children,
    maxOffset = 6,
    lerp = 0.18,
    className = "",
}: MagneticProps) {
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        let active = finePointer() && !prefersReducedMotion();
        let rafId = 0;
        let inside = false;
        const cur = { x: 0, y: 0 };
        const tgt = { x: 0, y: 0 };

        const stopAndReset = () => {
            if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = 0;
            }
            cur.x = 0;
            cur.y = 0;
            tgt.x = 0;
            tgt.y = 0;
            inside = false;
            el.style.transform = "";
            el.style.willChange = "";
        };

        const tick = () => {
            rafId = 0;
            cur.x += (tgt.x - cur.x) * lerp;
            cur.y += (tgt.y - cur.y) * lerp;

            const dx = Math.abs(tgt.x - cur.x);
            const dy = Math.abs(tgt.y - cur.y);

            if (dx < 0.05 && dy < 0.05) {
                cur.x = tgt.x;
                cur.y = tgt.y;
                if (!inside && Math.abs(cur.x) < 0.05 && Math.abs(cur.y) < 0.05) {
                    el.style.transform = "";
                    el.style.willChange = "";
                    return;
                }
                el.style.transform = `translate3d(${cur.x.toFixed(2)}px, ${cur.y.toFixed(2)}px, 0)`;
                el.style.willChange = "";
                return;
            }

            el.style.willChange = "transform";
            el.style.transform = `translate3d(${cur.x.toFixed(2)}px, ${cur.y.toFixed(2)}px, 0)`;
            rafId = requestAnimationFrame(tick);
        };

        const wake = () => {
            if (!rafId) {
                rafId = requestAnimationFrame(tick);
            }
        };

        const onPointerMove = (e: PointerEvent) => {
            if (!active || e.pointerType === "touch") return;
            const rect = el.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) return;

            inside = true;
            const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
            const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
            tgt.x = Math.max(-maxOffset, Math.min(maxOffset, nx * maxOffset));
            tgt.y = Math.max(-maxOffset, Math.min(maxOffset, ny * maxOffset));
            wake();
        };

        const onPointerLeave = () => {
            inside = false;
            tgt.x = 0;
            tgt.y = 0;
            if (active && (Math.abs(cur.x) > 0.05 || Math.abs(cur.y) > 0.05)) {
                wake();
            } else {
                stopAndReset();
            }
        };

        const onPrefChange = () => {
            active = finePointer() && !prefersReducedMotion();
            if (!active) stopAndReset();
        };

        el.addEventListener("pointermove", onPointerMove);
        el.addEventListener("pointerleave", onPointerLeave);
        const unsubscribe = subscribeMotionPreferences(onPrefChange);

        return () => {
            unsubscribe();
            el.removeEventListener("pointermove", onPointerMove);
            el.removeEventListener("pointerleave", onPointerLeave);
            stopAndReset();
        };
    }, [lerp, maxOffset]);

    return (
        <span ref={ref} className={`inline-block ${className}`.trim()}>
            {children}
        </span>
    );
}
