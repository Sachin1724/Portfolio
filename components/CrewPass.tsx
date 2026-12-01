"use client";

import dynamic from "next/dynamic";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const Lanyard = dynamic(() => import("./Lanyard"), { ssr: false });

const PORTRAIT = "/assets/sachin-portrait.webp";
const NAME = "Sachin Dada";
const ROLE = "Video editor and web developer";
const SINCE = "SINCE 2022";
// Same real results as the Index panel (StatIndex COMPETITIONS).
const RESULTS = [
    { event: "BPUT hackathon", result: "3rd position" },
    { event: "Trident hackathon", result: "Selected" },
    { event: "PMEC IEEE Edge AI national level hackathon", result: "4th position" },
];

const W = 1024;
const H = 1440;

type Faces = { front: string; back: string };

function wrap(ctx: CanvasRenderingContext2D, text: string, max: number) {
    const lines: string[] = [];
    let line = "";
    for (const word of text.split(" ")) {
        const next = line ? `${line} ${word}` : word;
        if (line && ctx.measureText(next).width > max) {
            lines.push(line);
            line = word;
        } else line = next;
    }
    if (line) lines.push(line);
    return lines;
}

async function composeFaces(display: string, mono: string): Promise<Faces> {
    await document.fonts.ready;
    const img = new window.Image();
    img.src = PORTRAIT;
    await img.decode();

    const mk = () => {
        const c = document.createElement("canvas");
        c.width = W;
        c.height = H;
        return c;
    };

    const front = mk();
    const f = front.getContext("2d")!;
    f.fillStyle = "#CCFF33";
    f.fillRect(0, 0, W, H);
    f.save();
    f.beginPath();
    f.rect(0, 0, W, 1000);
    f.clip();
    const pw = W * 1.15;
    f.drawImage(img, (W - pw) / 2, 60, pw, (pw * img.height) / img.width);
    f.restore();
    f.fillStyle = "#111111";
    f.fillRect(0, 1000, W, H - 1000);
    f.textBaseline = "alphabetic";
    f.fillStyle = "#CCFF33";
    f.font = `150px ${display}`;
    f.fillText(NAME.toUpperCase(), 64, 1160);
    f.fillStyle = "#F1EFEA";
    f.font = `34px ${mono}`;
    f.fillText(ROLE.toUpperCase(), 64, 1250);
    f.fillStyle = "#CCFF33";
    f.fillText(SINCE, 64, 1330);

    const back = mk();
    const b = back.getContext("2d")!;
    b.fillStyle = "#111111";
    b.fillRect(0, 0, W, H);
    b.fillStyle = "#CCFF33";
    b.font = `120px ${display}`;
    b.fillText("HACKATHONS", 64, 280);
    let y = 400;
    for (const r of RESULTS) {
        b.fillStyle = "#F1EFEA";
        b.font = `36px ${mono}`;
        for (const line of wrap(b, r.event, W - 128)) {
            b.fillText(line, 64, y);
            y += 52;
        }
        b.fillStyle = "#CCFF33";
        b.fillText(r.result, 64, y);
        y += 120;
    }

    return { front: front.toDataURL("image/png"), back: back.toDataURL("image/png") };
}

function canRun3d() {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    if (document.documentElement.getAttribute("data-motion") === "off") return false;
    if (nav.connection?.saveData) return false;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (coarse && (nav.hardwareConcurrency ?? 8) <= 4) return false;
    try {
        const c = document.createElement("canvas");
        return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
        return false;
    }
}

/**
 * About crew pass: React Bits Lanyard (the only WebGL canvas on the page) mounted
 * only while the tile is within one viewport, with a static CSS badge as fallback.
 */
export default function CrewPass() {
    const tileRef = useRef<HTMLDivElement>(null);
    const nameRef = useRef<HTMLSpanElement>(null);
    const roleRef = useRef<HTMLSpanElement>(null);
    const [near, setNear] = useState(false);
    const [allowed, setAllowed] = useState(false);
    const [faces, setFaces] = useState<Faces | null>(null);
    const [fine, setFine] = useState(false);

    useEffect(() => {
        const sync = () => {
            setAllowed(canRun3d());
            setFine(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
        };
        sync();
        const mo = new MutationObserver(sync);
        mo.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ["data-motion"],
        });
        return () => mo.disconnect();
    }, []);

    useEffect(() => {
        const tile = tileRef.current;
        if (!tile) return;
        const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), {
            rootMargin: "100% 0px",
        });
        io.observe(tile);
        return () => io.disconnect();
    }, []);

    const live = allowed && near;

    useEffect(() => {
        if (!live || faces) return;
        const display = nameRef.current ? getComputedStyle(nameRef.current).fontFamily : "Anton";
        const mono = roleRef.current ? getComputedStyle(roleRef.current).fontFamily : "monospace";
        let dead = false;
        composeFaces(display, mono)
            .then((f) => !dead && setFaces(f))
            .catch(() => undefined);
        return () => {
            dead = true;
        };
    }, [live, faces]);

    const show3d = live && faces !== null;

    useEffect(() => {
        if (!show3d) return;
        const t = window.setTimeout(() => ScrollTrigger.refresh(), 300);
        return () => window.clearTimeout(t);
    }, [show3d]);

    return (
        <figure
            ref={tileRef}
            className="relative m-0 min-w-0 aspect-[4/5] md:aspect-[3/4] bg-paper border border-ink overflow-hidden"
        >
            <figcaption className="sr-only">
                Crew pass: {NAME}, {ROLE}, since 2022. Hackathon results are listed in the Index section.
            </figcaption>

            {show3d && faces ? (
                <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{ touchAction: "pan-y" }}
                >
                    <Lanyard
                        frontImage={faces.front}
                        backImage={faces.back}
                        cardColor="#CCFF33"
                        strapColor="#111111"
                        breeze={0.3}
                        intro
                        interactive={fine}
                    />
                    {fine ? (
                        <span className="absolute bottom-3 left-3 font-mono text-[12px] leading-none text-graphite pointer-events-none">
                            Drag the pass to swing it
                        </span>
                    ) : null}
                </div>
            ) : (
                <div aria-hidden="true" className="absolute inset-0">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-[16%] bg-ink" />
                    <div className="absolute left-1/2 top-[13%] w-[62%] aspect-[1.6/2.25] -translate-x-1/2 -rotate-[4deg] bg-lime border border-ink overflow-hidden">
                        <Image
                            src={PORTRAIT}
                            alt=""
                            width={600}
                            height={966}
                            sizes="30vw"
                            className="absolute left-1/2 top-[4%] w-[115%] max-w-none h-auto -translate-x-1/2"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-[30%] bg-ink px-[6%] pt-[4%] flex flex-col justify-between pb-[5%]">
                            <span
                                ref={nameRef}
                                className="font-display uppercase text-lime-ink leading-none text-[clamp(1.5rem,3.2vw,3.2rem)]"
                            >
                                {NAME}
                            </span>
                            <span
                                ref={roleRef}
                                className="font-mono uppercase text-paper leading-tight text-[9px] sm:text-[11px]"
                            >
                                {ROLE}
                                <br />
                                <span className="text-lime-ink">{SINCE}</span>
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </figure>
    );
}
