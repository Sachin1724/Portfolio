"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import { useEffect, useRef } from "react";
import { PRELOAD_DONE, registerSwissMotion } from "@/lib/motion";

registerSwissMotion();

/**
 * First visit of the session only. An inline script in the layout sets html[data-preload="on"] (never under
 * reduced motion), which makes the panel visible in CSS before any JS runs. A CSS animation hides it after 3s
 * and the JS timeline removes the attribute at about 1.5s. Page content stays in the DOM underneath.
 */
export default function Preloader() {
    const panel = useRef<HTMLDivElement>(null);
    const count = useRef<HTMLSpanElement>(null);
    const bar = useRef<HTMLSpanElement>(null);
    const lenis = useLenis();
    const lenisRef = useRef(lenis);
    lenisRef.current = lenis;

    useEffect(() => {
        if (lenis && document.documentElement.dataset.preload === "on") lenis.stop();
    }, [lenis]);

    useGSAP(
        () => {
            const root = document.documentElement;
            if (root.dataset.preload !== "on" || !panel.current) return;
            try {
                sessionStorage.setItem("pl", "1");
            } catch {}
            const blockTab = (e: KeyboardEvent) => {
                if (e.key === "Tab") e.preventDefault();
            };
            window.addEventListener("keydown", blockTab, true);
            (document.activeElement as HTMLElement | null)?.blur?.();

            let done = false;
            const finish = () => {
                if (done) return;
                done = true;
                window.removeEventListener("keydown", blockTab, true);
                delete root.dataset.preload;
                lenisRef.current?.start();
                window.dispatchEvent(new Event(PRELOAD_DONE));
            };
            const failsafe = window.setTimeout(finish, 3000);
            const n = { v: 0 };
            const tl = gsap.timeline({ onComplete: finish });
            tl.from("[data-pl='line']", { yPercent: 110, duration: 0.7, stagger: 0.12, ease: "swissOut" }, 0)
                .fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "power3.out" }, 0)
                .to(
                    n,
                    {
                        v: 100,
                        duration: 1,
                        ease: "power3.out",
                        onUpdate: () => {
                            if (count.current) count.current.textContent = String(Math.round(n.v));
                        },
                    },
                    0
                )
                .to(panel.current, { yPercent: -100, duration: 0.5, ease: "swissInOut" }, 1.0);

            return () => {
                window.clearTimeout(failsafe);
                window.removeEventListener("keydown", blockTab, true);
                tl.kill();
                finish();
            };
        },
        { scope: panel }
    );

    return (
        <div ref={panel} className="preloader" aria-hidden="true">
            <div className="preloader-inner">
                <p className="m-0 overflow-hidden pb-[0.06em] font-index text-[clamp(3rem,13vw,10rem)] uppercase leading-[0.95]">
                    <span data-pl="line" className="block">
                        Sachin Dada
                    </span>
                </p>
                <p className="m-0 mt-1 overflow-hidden py-[0.12em] font-odia text-[clamp(1.5rem,5vw,3rem)] font-semibold leading-[1.3]">
                    <span data-pl="line" className="block">
                        ସଚିନ ଦାଦା
                    </span>
                </p>
            </div>
            <div className="preloader-foot">
                <span ref={bar} className="preloader-bar" />
                <p className="m-0 mt-3 text-right font-index text-[clamp(2rem,5vw,3.5rem)] leading-none tabular-nums">
                    <span ref={count}>0</span>
                </p>
            </div>
        </div>
    );
}
