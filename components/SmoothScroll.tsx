"use client";

import { ReactLenis, useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

// Keeps ScrollTrigger in step with Lenis. Lenis runs its own rAF (autoRaf).
function SyncScrollTrigger() {
    useLenis(() => ScrollTrigger.update());
    return null;
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
    const [reduce, setReduce] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => setReduce(mq.matches);
        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, []);

    // Reduced motion: Lenis stays mounted (no remount of the page) but hands wheel and touch back to the browser.
    return (
        <ReactLenis root options={{ autoRaf: true, lerp: 0.1, smoothWheel: !reduce, syncTouch: false }}>
            <SyncScrollTrigger />
            {children}
        </ReactLenis>
    );
}
