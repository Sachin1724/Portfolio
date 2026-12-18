"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { onPreloadDone, prefersReducedMotion, registerSwissMotion } from "@/lib/motion";

registerSwissMotion();

/** Counts 0 to `to` once when it enters view. The final value is the SSR text and the reduced-motion text. */
export default function CountUp({ to, suffix = "", className = "" }: { to: number; suffix?: string; className?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const final = `${to}${suffix}`;

    useGSAP(
        () => {
            const el = ref.current;
            if (!el || prefersReducedMotion()) return;
            const n = { v: 0 };
            let tw: gsap.core.Tween | undefined;
            let off = () => {};
            el.textContent = `0${suffix}`;
            const st = ScrollTrigger.create({
                trigger: el,
                start: "top 92%",
                once: true,
                onEnter: () => {
                    off = onPreloadDone(() => {
                        tw = gsap.to(n, {
                            v: to,
                            duration: 1.1,
                            ease: "power3.out",
                            onUpdate: () => {
                                el.textContent = `${Math.round(n.v)}${suffix}`;
                            },
                            onComplete: () => {
                                el.textContent = final;
                            },
                        });
                    });
                },
            });
            return () => {
                st.kill();
                off();
                tw?.kill();
                el.textContent = final;
            };
        },
        { scope: ref }
    );

    return (
        <span ref={ref} className={`tabular-nums ${className}`.trim()}>
            {final}
        </span>
    );
}
