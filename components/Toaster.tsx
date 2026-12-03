"use client";

import { useEffect, useRef, useState } from "react";

const SHOW_MS = 2000;
const EXIT_MS = 140;

/** Single bottom-left toast (Sonner pattern). Enter slides up, exit is faster. */
export default function Toaster() {
    const [message, setMessage] = useState("");
    const [shown, setShown] = useState(false);
    const timers = useRef<number[]>([]);

    useEffect(() => {
        const clear = () => {
            timers.current.forEach((t) => window.clearTimeout(t));
            timers.current = [];
        };
        const onShow = (e: Event) => {
            clear();
            setMessage(String((e as CustomEvent).detail ?? ""));
            setShown(false);
            // one frame later so the enter transition runs from the hidden state
            timers.current.push(window.setTimeout(() => setShown(true), 20));
            timers.current.push(window.setTimeout(() => setShown(false), SHOW_MS));
            timers.current.push(window.setTimeout(() => setMessage(""), SHOW_MS + EXIT_MS));
        };
        window.addEventListener("toast:show", onShow);
        return () => {
            window.removeEventListener("toast:show", onShow);
            clear();
        };
    }, []);

    return (
        <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
            data-toaster
            className="pointer-events-none fixed bottom-4 left-4 z-[70] sm:bottom-6 sm:left-6"
        >
            {message ? (
                <div className="toast" data-shown={shown}>
                    <span aria-hidden="true" className="inline-block h-2 w-2 shrink-0 bg-accent" />
                    {message}
                </div>
            ) : null}
        </div>
    );
}
