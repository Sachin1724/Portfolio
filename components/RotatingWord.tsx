"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Cycles through words in place (React Bits RotatingText, CSS version). Screen readers get the full list once;
 * reduced motion shows the full list as plain text. Pauses while off-screen.
 */
export default function RotatingWord({ words, interval = 2400, className = "" }: { words: string[]; interval?: number; className?: string }) {
    const [i, setI] = useState(0);
    const [still, setStill] = useState(false);
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        if (prefersReducedMotion()) {
            setStill(true);
            return;
        }
        let timer: number | undefined;
        const io = new IntersectionObserver(([e]) => {
            window.clearInterval(timer);
            if (e.isIntersecting) timer = window.setInterval(() => setI((n) => (n + 1) % words.length), interval);
        });
        if (ref.current) io.observe(ref.current);
        return () => {
            io.disconnect();
            window.clearInterval(timer);
        };
    }, [words.length, interval]);

    const list = words.slice(0, -1).join(", ") + " and " + words[words.length - 1];
    if (still) return <span className={className}>{list}</span>;

    return (
        <span ref={ref} className={`relative inline-grid overflow-hidden align-bottom ${className}`}>
            <span className="sr-only">{list}</span>
            <span key={words[i]} aria-hidden="true" className="word-in col-start-1 row-start-1 whitespace-nowrap">
                {words[i]}
            </span>
        </span>
    );
}
