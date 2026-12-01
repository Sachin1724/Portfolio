"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { useEffect, useRef, useState } from "react";
import Noise from "./Noise";

gsap.registerPlugin(CustomEase);
CustomEase.create("cinemaDolly", "0.76,0,0.24,1");

/**
 * Global cinema overlay mounted once in app/page.tsx:
 * - Desktop fine-pointer 12fps Noise canvas (CSS static grain fallback elsewhere)
 * - Cold-open letterbox bars (unmounted after 1100ms or on scroll skip)
 * - Light leak element (triggered on ink -> paper GroundWipe)
 * - One-shot 1px lime anamorphic flare across SACHIN on desktop hero load
 */
export default function CinemaLayer() {
    const [useNoiseCanvas, setUseNoiseCanvas] = useState(false);
    const [motionAllowed, setMotionAllowed] = useState(false);
    const [showColdOpenBars, setShowColdOpenBars] = useState(true);
    const [flareGeometry, setFlareGeometry] = useState<{
        top: number;
        left: number;
    } | null>(null);

    const topBarRef = useRef<HTMLDivElement>(null);
    const bottomBarRef = useRef<HTMLDivElement>(null);
    const leakRef = useRef<HTMLDivElement>(null);
    const flareRef = useRef<HTMLDivElement>(null);
    const flareFiredRef = useRef(false);

    useEffect(() => {
        const pointerQuery = window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        );
        const reduceQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const sync = () => {
            const motionOff =
                document.documentElement.getAttribute("data-motion") === "off";
            const allowMotion = !reduceQuery.matches && !motionOff;
            const allowNoise = pointerQuery.matches && allowMotion;

            setMotionAllowed(allowMotion);
            setUseNoiseCanvas(allowNoise);

            if (allowNoise) {
                document.documentElement.setAttribute(
                    "data-noise-canvas",
                    "on"
                );
            } else {
                document.documentElement.removeAttribute("data-noise-canvas");
            }

            if (!allowMotion) {
                setShowColdOpenBars(false);
                setFlareGeometry(null);
            }
        };

        sync();
        pointerQuery.addEventListener("change", sync);
        reduceQuery.addEventListener("change", sync);

        const observer = new MutationObserver(sync);
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ["data-motion"],
        });

        return () => {
            pointerQuery.removeEventListener("change", sync);
            reduceQuery.removeEventListener("change", sync);
            observer.disconnect();
            document.documentElement.removeAttribute("data-noise-canvas");
        };
    }, []);

    useEffect(() => {
        const reduceQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );
        const motionOff =
            document.documentElement.getAttribute("data-motion") === "off";
        const hasDeepHash =
            Boolean(window.location.hash) && window.location.hash !== "#main";

        if (
            reduceQuery.matches ||
            motionOff ||
            window.scrollY > 20 ||
            hasDeepHash
        ) {
            setShowColdOpenBars(false);
            return;
        }

        const topBar = topBarRef.current;
        const bottomBar = bottomBarRef.current;
        if (!topBar || !bottomBar) return;

        const tl = gsap.timeline({
            onComplete: () => {
                setShowColdOpenBars(false);
            },
        });

        tl.fromTo(
            [topBar, bottomBar],
            { scaleY: 1 },
            {
                scaleY: 0,
                duration: 1.1,
                ease: "cinemaDolly",
            },
            0
        );

        const skipBars = () => {
            if (window.scrollY > 12) {
                tl.kill();
                setShowColdOpenBars(false);
            }
        };

        window.addEventListener("scroll", skipBars, { passive: true });
        return () => {
            window.removeEventListener("scroll", skipBars);
            tl.kill();
        };
    }, []);

    useEffect(() => {
        const handleLightLeak = () => {
            if (!motionAllowed) return;
            const leak = leakRef.current;
            if (!leak) return;

            gsap.killTweensOf(leak);
            const tl = gsap.timeline();
            tl.fromTo(
                leak,
                { x: "-30vw", opacity: 0 },
                { x: "110vw", duration: 0.6, ease: "sine.inOut" },
                0
            )
                .to(
                    leak,
                    { opacity: 0.35, duration: 0.3, ease: "sine.inOut" },
                    0
                )
                .to(
                    leak,
                    { opacity: 0, duration: 0.3, ease: "sine.inOut" },
                    0.3
                );
        };

        const handleFlare = () => {
            if (flareFiredRef.current || !motionAllowed) return;
            if (window.innerWidth < 640 || window.scrollY > 40) return;

            const nameEl = document.querySelector<HTMLElement>(
                "[data-hero-name]"
            );
            if (!nameEl) return;

            const rect = nameEl.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) return;

            flareFiredRef.current = true;
            setFlareGeometry({
                top: Math.round(rect.top + rect.height * 0.46),
                left: Math.max(0, Math.round(rect.left)),
            });
        };

        window.addEventListener("cinema:light-leak", handleLightLeak);
        window.addEventListener("cinema:flare", handleFlare);

        return () => {
            window.removeEventListener("cinema:light-leak", handleLightLeak);
            window.removeEventListener("cinema:flare", handleFlare);
        };
    }, [motionAllowed]);

    useEffect(() => {
        if (!flareGeometry) return;
        const flare = flareRef.current;
        if (!flare) return;

        const tween = gsap.fromTo(
            flare,
            { width: "0vw", opacity: 0.8 },
            {
                width: "60vw",
                opacity: 0,
                duration: 0.5,
                ease: "power4.out",
                onComplete: () => {
                    setFlareGeometry(null);
                },
            }
        );

        return () => {
            tween.kill();
        };
    }, [flareGeometry]);

    return (
        <>
            {useNoiseCanvas ? (
                <Noise
                    fixed
                    opacity={0.05}
                    fps={12}
                    size={1}
                    dust={0}
                    scratches={0}
                    scanlines={0}
                    flicker={0}
                    blendMode="overlay"
                    zIndex={60}
                />
            ) : null}

            {showColdOpenBars ? (
                <div
                    aria-hidden="true"
                    className="cinema-letterbox fixed inset-0 pointer-events-none z-[45] overflow-hidden"
                >
                    <div
                        ref={topBarRef}
                        className="absolute top-0 inset-x-0 h-[8svh] sm:h-[12svh] bg-ink origin-top will-change-transform"
                    />
                    <div
                        ref={bottomBarRef}
                        className="absolute bottom-0 inset-x-0 h-[8svh] sm:h-[12svh] bg-ink origin-bottom will-change-transform"
                    />
                </div>
            ) : null}

            <div
                aria-hidden="true"
                className="cinema-leak fixed inset-0 pointer-events-none z-[55] overflow-hidden"
            >
                <div
                    ref={leakRef}
                    className="absolute top-1/2 left-0 -translate-y-1/2 w-[70vw] h-[70vw] rounded-full mix-blend-screen opacity-0 will-change-transform"
                    style={{
                        background:
                            "radial-gradient(closest-side, rgba(255, 178, 63, 0.55), transparent)",
                    }}
                />
            </div>

            {flareGeometry ? (
                <div
                    aria-hidden="true"
                    className="cinema-flare fixed inset-0 pointer-events-none z-[44] overflow-hidden"
                >
                    <div
                        ref={flareRef}
                        style={{
                            top: `${flareGeometry.top}px`,
                            left: `${flareGeometry.left}px`,
                        }}
                        className="fixed h-px bg-lime opacity-0 will-change-[width,opacity]"
                    />
                </div>
            ) : null}
        </>
    );
}
