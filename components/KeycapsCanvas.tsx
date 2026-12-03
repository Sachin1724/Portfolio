"use client";

import { useEffect, useRef } from "react";
import {
    CanvasTexture,
    Color,
    DirectionalLight,
    Group,
    HemisphereLight,
    MathUtils,
    Mesh,
    MeshBasicMaterial,
    MeshStandardMaterial,
    PerspectiveCamera,
    PlaneGeometry,
    Raycaster,
    SRGBColorSpace,
    Scene,
    Vector2,
    Vector3,
    WebGLRenderer,
    type BufferGeometry,
    type Material,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

interface CapDef {
    id: string;
    legend: string;
    mono?: boolean;
    col: number;
    row: number;
    action?: boolean;
    orange?: boolean;
}

const CAPS: CapDef[] = [
    { id: "blank-a", legend: "", col: 0, row: 0 },
    { id: "cmd", legend: "⌘", mono: true, col: 1, row: 0, action: true },
    { id: "k", legend: "K", col: 2, row: 0, action: true, orange: true },
    { id: "s", legend: "S", col: 0, row: 1 },
    { id: "d", legend: "D", col: 1, row: 1 },
    { id: "braces", legend: "{ }", mono: true, col: 2, row: 1 },
    { id: "tag", legend: "</>", mono: true, col: 0, row: 2 },
    { id: "blank-b", legend: "", col: 1, row: 2 },
    { id: "blank-c", legend: "", col: 2, row: 2 },
];

const FOV = 28;
const CAP_H = 0.5;

interface Cap {
    def: CapDef;
    group: Group;
    body: Mesh;
    bodyMat: MeshStandardMaterial;
    dishMat: MeshStandardMaterial;
    legendTex: CanvasTexture | null;
    legendCanvas: HTMLCanvasElement | null;
    phase: number;
    cur: number;
}

function cssColor(name: string, fallback: string): Color {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    try {
        return new Color(v || fallback);
    } catch {
        return new Color(fallback);
    }
}

function lightness(c: Color): number {
    return c.getHSL({ h: 0, s: 0, l: 0 }).l;
}

/** Three.js keycap cluster. Loaded only through next/dynamic (ssr: false). */
export default function KeycapsCanvas({
    onReady,
    onFail,
}: {
    onReady: () => void;
    onFail: () => void;
}) {
    const hostRef = useRef<HTMLDivElement>(null);
    const cb = useRef({ onReady, onFail });
    cb.current = { onReady, onFail };

    useEffect(() => {
        const host = hostRef.current;
        if (!host) return;

        const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        let reduced = reducedQuery.matches;

        let renderer: WebGLRenderer;
        try {
            renderer = new WebGLRenderer({ antialias: true, alpha: true });
        } catch {
            cb.current.onFail();
            return;
        }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, fine ? 1.75 : 1.25));
        renderer.setClearColor(0x000000, 0);
        const canvas = renderer.domElement;
        canvas.setAttribute("aria-hidden", "true");
        canvas.style.cssText = "display:block;width:100%;height:100%;touch-action:pan-y;";
        host.appendChild(canvas);

        const scene = new Scene();
        const camera = new PerspectiveCamera(FOV, 1.25, 0.1, 50);
        const cluster = new Group();
        scene.add(cluster);

        const hemi = new HemisphereLight(0xffffff, 0x999999, 1.15);
        const key = new DirectionalLight(0xffffff, 2.4);
        key.position.set(3, 6, 4);
        const rim = new DirectionalLight(0xff5b1f, 1.6);
        rim.position.set(-4, 2.5, -5);
        scene.add(hemi, key, rim);

        const geoms: BufferGeometry[] = [];
        const mats: Material[] = [];
        const textures: CanvasTexture[] = [];
        const bodyGeo = new RoundedBoxGeometry(1, CAP_H, 1, 3, 0.14);
        const dishGeo = new RoundedBoxGeometry(0.74, 0.08, 0.74, 2, 0.05);
        const legendGeo = new PlaneGeometry(0.62, 0.62);
        const shadowGeo = new PlaneGeometry(4.4, 4.4);
        geoms.push(bodyGeo, dishGeo, legendGeo, shadowGeo);

        // fake contact shadow: radial alpha texture on a plane under the cluster
        const shadowCanvas = document.createElement("canvas");
        shadowCanvas.width = shadowCanvas.height = 128;
        const sctx = shadowCanvas.getContext("2d");
        if (sctx) {
            const g = sctx.createRadialGradient(64, 64, 0, 64, 64, 64);
            g.addColorStop(0, "rgba(0,0,0,0.9)");
            g.addColorStop(0.55, "rgba(0,0,0,0.25)");
            g.addColorStop(1, "rgba(0,0,0,0)");
            sctx.fillStyle = g;
            sctx.fillRect(0, 0, 128, 128);
        }
        const shadowTex = new CanvasTexture(shadowCanvas);
        const shadowMat = new MeshBasicMaterial({
            map: shadowTex,
            transparent: true,
            opacity: 0.12,
            depthWrite: false,
        });
        const shadow = new Mesh(shadowGeo, shadowMat);
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.y = -0.02;
        cluster.add(shadow);
        mats.push(shadowMat);
        textures.push(shadowTex);

        const caps: Cap[] = CAPS.map((def, i) => {
            const bodyMat = new MeshStandardMaterial({ roughness: 0.55, metalness: 0 });
            const dishMat = new MeshStandardMaterial({ roughness: 0.62, metalness: 0 });
            mats.push(bodyMat, dishMat);
            const group = new Group();
            const body = new Mesh(bodyGeo, bodyMat);
            body.position.y = CAP_H / 2;
            body.userData.cap = i;
            // slightly inset top plate reads as a dished keycap top
            const dish = new Mesh(dishGeo, dishMat);
            dish.position.y = CAP_H - 0.04 + 0.012;
            group.add(body, dish);
            let legendTex: CanvasTexture | null = null;
            let legendCanvas: HTMLCanvasElement | null = null;
            if (def.legend) {
                legendCanvas = document.createElement("canvas");
                legendCanvas.width = legendCanvas.height = 256;
                legendTex = new CanvasTexture(legendCanvas);
                legendTex.colorSpace = SRGBColorSpace;
                legendTex.anisotropy = 4;
                textures.push(legendTex);
                const legendMat = new MeshBasicMaterial({
                    map: legendTex,
                    transparent: true,
                    toneMapped: false,
                });
                mats.push(legendMat);
                const plane = new Mesh(legendGeo, legendMat);
                plane.rotation.x = -Math.PI / 2;
                plane.position.y = CAP_H + 0.014;
                group.add(plane);
            }
            group.position.set((def.col - 1) * 1.2 + (def.row - 1) * 0.28, 0, (def.row - 1) * 1.2);
            cluster.add(group);
            return { def, group, body, bodyMat, dishMat, legendTex, legendCanvas, phase: i * 1.7, cur: 0 };
        });
        const bodies = caps.map((c) => c.body);

        const drawLegends = (paper: Color) => {
            const cs = getComputedStyle(document.body);
            const sans = cs.getPropertyValue("--font-sans").trim() || "sans-serif";
            const mono = cs.getPropertyValue("--font-mono").trim() || "monospace";
            caps.forEach((cap) => {
                if (!cap.legendCanvas || !cap.legendTex) return;
                const ctx = cap.legendCanvas.getContext("2d");
                if (!ctx) return;
                ctx.clearRect(0, 0, 256, 256);
                ctx.fillStyle = cap.def.orange ? "#111111" : `#${paper.getHexString()}`;
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                const n = cap.def.legend.length;
                const size = cap.def.mono ? (n > 2 ? 92 : n > 1 ? 118 : 168) : 180;
                ctx.font = `${cap.def.mono ? 500 : 780} ${size}px ${cap.def.mono ? mono : sans}`;
                ctx.fillText(cap.def.legend, 128, 140);
                cap.legendTex.needsUpdate = true;
            });
        };

        let fontsOk = false;
        const applyTheme = () => {
            const fg = cssColor("--fg", "#111111");
            const bg = cssColor("--bg", "#F4F3EE");
            const accent = cssColor("--accent", "#FF5B1F");
            const dark = lightness(bg) < 0.5;
            const ink = fg.clone().multiplyScalar(dark ? 0.78 : 1.15);
            caps.forEach((cap) => {
                const base = cap.def.orange ? accent : ink;
                cap.bodyMat.color.copy(base);
                cap.dishMat.color.copy(base).lerp(new Color(dark ? 0x000000 : 0xffffff), 0.1);
            });
            if (fontsOk) drawLegends(bg);
            hemi.groundColor.set(dark ? 0x222222 : 0x999999);
            shadowMat.opacity = dark ? 0.2 : 0.12;
            rim.color.copy(accent);
        };

        // ---- state ----
        const pointer = { x: 0, y: 0 };
        const smooth = { x: 0, y: 0, scroll: 0 };
        let hovered = -1;
        let menuOpen = false;
        let width = 1;
        let height = 1;
        let unitsPerPx = 0.01;
        let frame = 0;
        let raf = 0;
        let pending = 0;
        let running = false;
        let visible = true;
        let lastT = 0;
        const raycaster = new Raycaster();
        const ndc = new Vector2();
        const tmp = new Vector3();

        const resize = () => {
            const r = host.getBoundingClientRect();
            width = Math.max(1, Math.round(r.width));
            height = Math.max(1, Math.round(r.height));
            renderer.setSize(width, height, false);
            camera.aspect = width / height;
            const tan = Math.tan(MathUtils.degToRad(FOV / 2));
            const d = Math.max(4.4 / (2 * tan * camera.aspect), 4.9 / (2 * tan));
            camera.position.set(0, 0, d);
            camera.lookAt(0, 0, 0);
            camera.updateProjectionMatrix();
            unitsPerPx = (2 * d * tan) / height;
        };

        const publish = () => {
            host.dataset.frames = String(renderer.info.render.frame);
            host.dataset.pressed = String(menuOpen);
            host.dataset.hovered = hovered >= 0 ? caps[hovered].def.id : "";
            caps.forEach((cap) => {
                if (!cap.def.action) return;
                cap.group.getWorldPosition(tmp);
                tmp.y += CAP_H;
                tmp.project(camera);
                const xy = `${(((tmp.x + 1) / 2) * width).toFixed(1)},${(((1 - tmp.y) / 2) * height).toFixed(1)}`;
                if (cap.def.id === "cmd") host.dataset.capCmd = xy;
                else host.dataset.capK = xy;
            });
        };

        const step = (dt: number) => {
            const kPos = reduced ? 1 : 1 - Math.exp(-dt * 24);
            const kRot = reduced ? 1 : 1 - Math.exp(-dt * 5);
            smooth.x += ((reduced ? 0 : pointer.x) - smooth.x) * kRot;
            smooth.y += ((reduced ? 0 : pointer.y) - smooth.y) * kRot;
            const sy = reduced ? 0 : window.scrollY;
            const scrollTarget = MathUtils.clamp(sy / Math.max(1, height * 1.6), 0, 1);
            smooth.scroll += (scrollTarget - smooth.scroll) * kRot;
            const t = performance.now() / 1000;

            const lim = MathUtils.degToRad(12);
            cluster.rotation.x = 0.92 + smooth.y * lim * 0.8 + smooth.scroll * 0.25;
            cluster.rotation.y = -0.38 + smooth.x * lim + smooth.scroll * 0.7;
            // the page scrolls 1x; letting the cluster sink 0.1x of that gives a 0.9x parallax
            cluster.position.y = -sy * 0.1 * unitsPerPx;

            caps.forEach((cap, i) => {
                let target = 0;
                if (cap.def.action && menuOpen) target = -0.15;
                if (hovered === i) target += cap.def.action ? 0.1 : -0.08;
                cap.cur += (target - cap.cur) * kPos;
                cap.group.position.y = (reduced ? 0 : Math.sin(t * 0.7 + cap.phase) * 0.035) + cap.cur;
                cap.group.rotation.z = reduced ? 0 : Math.sin(t * 0.5 + cap.phase) * 0.015;
            });
        };

        const draw = () => {
            renderer.render(scene, camera);
            frame += 1;
            if (frame === 1 || frame % 20 === 0) publish();
        };

        const loop = (now: number) => {
            raf = requestAnimationFrame(loop);
            const dt = Math.min(0.05, (now - lastT) / 1000 || 0.016);
            lastT = now;
            step(dt);
            draw();
        };
        const start = () => {
            if (running || reduced || !visible || document.hidden) return;
            running = true;
            lastT = performance.now();
            raf = requestAnimationFrame(loop);
        };
        const stop = () => {
            running = false;
            cancelAnimationFrame(raf);
        };
        /** Reduced motion: a single static frame, redrawn only when state changes. */
        const redrawStatic = () => {
            if (!reduced || pending) return;
            pending = requestAnimationFrame(() => {
                pending = 0;
                step(1);
                draw();
                publish();
            });
        };

        // ---- events ----
        const castAt = (clientX: number, clientY: number): number => {
            const r = canvas.getBoundingClientRect();
            ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
            raycaster.setFromCamera(ndc, camera);
            const hit = raycaster.intersectObjects(bodies, false)[0];
            return hit ? (hit.object.userData.cap as number) : -1;
        };
        const onWindowMove = (e: PointerEvent) => {
            const r = host.getBoundingClientRect();
            pointer.x = MathUtils.clamp(((e.clientX - (r.left + r.width / 2)) / window.innerWidth) * 2, -1, 1);
            pointer.y = MathUtils.clamp(((e.clientY - (r.top + r.height / 2)) / window.innerHeight) * 2, -1, 1);
        };
        const onCanvasMove = (e: PointerEvent) => {
            const idx = castAt(e.clientX, e.clientY);
            if (idx === hovered) return;
            hovered = idx;
            canvas.style.cursor = idx >= 0 && caps[idx].def.action ? "pointer" : "";
            redrawStatic();
        };
        const onCanvasLeave = () => {
            if (hovered === -1) return;
            hovered = -1;
            canvas.style.cursor = "";
            redrawStatic();
        };
        const onClick = (e: MouseEvent) => {
            const idx = castAt(e.clientX, e.clientY);
            if (idx >= 0 && caps[idx].def.action) {
                window.dispatchEvent(new CustomEvent("command-menu:open"));
            }
        };
        const onMenuState = (e: Event) => {
            menuOpen = Boolean((e as CustomEvent).detail?.open);
            host.dataset.pressed = String(menuOpen);
            redrawStatic();
        };
        const onScroll = () => redrawStatic();
        const onVisibility = () => (document.hidden ? stop() : start());
        const onMotionChange = () => {
            reduced = reducedQuery.matches;
            if (reduced) {
                stop();
                redrawStatic();
            } else start();
        };
        const onThemeChange = () => {
            applyTheme();
            redrawStatic();
        };

        const ro = new ResizeObserver(() => {
            resize();
            if (reduced || !running) {
                step(1);
                draw();
                publish();
            }
        });
        const io = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible) start();
            else stop();
        });
        const mo = new MutationObserver(onThemeChange);
        const schemeQuery = window.matchMedia("(prefers-color-scheme: dark)");

        let disposed = false;
        resize();
        applyTheme();
        Promise.race([
            document.fonts.ready,
            new Promise((resolve) => window.setTimeout(resolve, 1500)),
        ]).then(() => {
            if (disposed) return;
            fontsOk = true;
            applyTheme();
            step(1);
            draw();
            publish();
            host.dataset.ready = "true";
            cb.current.onReady();
            ro.observe(host);
            io.observe(host);
            start();
        });

        if (fine) {
            window.addEventListener("pointermove", onWindowMove, { passive: true });
            canvas.addEventListener("pointermove", onCanvasMove);
            canvas.addEventListener("pointerleave", onCanvasLeave);
        }
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("command-menu:state", onMenuState);
        document.addEventListener("visibilitychange", onVisibility);
        canvas.addEventListener("click", onClick);
        reducedQuery.addEventListener("change", onMotionChange);
        schemeQuery.addEventListener("change", onThemeChange);
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

        return () => {
            disposed = true;
            stop();
            cancelAnimationFrame(pending);
            ro.disconnect();
            io.disconnect();
            mo.disconnect();
            window.removeEventListener("pointermove", onWindowMove);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("command-menu:state", onMenuState);
            document.removeEventListener("visibilitychange", onVisibility);
            canvas.removeEventListener("pointermove", onCanvasMove);
            canvas.removeEventListener("pointerleave", onCanvasLeave);
            canvas.removeEventListener("click", onClick);
            reducedQuery.removeEventListener("change", onMotionChange);
            schemeQuery.removeEventListener("change", onThemeChange);
            geoms.forEach((g) => g.dispose());
            mats.forEach((m) => m.dispose());
            textures.forEach((t) => t.dispose());
            renderer.dispose();
            renderer.forceContextLoss();
            canvas.remove();
        };
    }, []);

    return <div ref={hostRef} className="absolute inset-0" aria-hidden="true" />;
}
