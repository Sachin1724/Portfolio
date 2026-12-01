"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const ScrollReel = dynamic(() => import("./ScrollReel"), { ssr: false });

/** Loads the three.js reel only after the page is idle, so it never competes with first paint. */
export default function LazyScrollReel() {
    const [ready, setReady] = useState(false);
    useEffect(() => {
        const run = () => setReady(true);
        if ("requestIdleCallback" in window) {
            const id = window.requestIdleCallback(run, { timeout: 3000 });
            return () => window.cancelIdleCallback(id);
        }
        const t = setTimeout(run, 1500);
        return () => clearTimeout(t);
    }, []);
    return ready ? <ScrollReel /> : null;
}
