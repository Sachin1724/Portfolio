"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const LIME = 0xccff33;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Flange disc with six lightening holes, extruded to a thin plate. */
function flange(): THREE.BufferGeometry {
    const shape = new THREE.Shape();
    shape.absarc(0, 0, 1, 0, Math.PI * 2, false);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const hole = new THREE.Path();
        hole.absarc(Math.cos(a) * 0.6, Math.sin(a) * 0.6, 0.21, 0, Math.PI * 2, true);
        shape.holes.push(hole);
    }
    const center = new THREE.Path();
    center.absarc(0, 0, 0.13, 0, Math.PI * 2, true);
    shape.holes.push(center);
    return new THREE.ExtrudeGeometry(shape, { depth: 0.07, bevelEnabled: false, curveSegments: 40 });
}

/** Film strip texture: dark base with perforations along both edges. */
function stripTexture(): THREE.CanvasTexture {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 512;
    const g = c.getContext("2d")!;
    g.fillStyle = "#161616";
    g.fillRect(0, 0, 64, 512);
    g.fillStyle = "#F1EFEA";
    for (let y = 8; y < 512; y += 32) {
        g.fillRect(6, y, 8, 14);
        g.fillRect(50, y, 8, 14);
    }
    g.fillStyle = "#2b2b2b";
    for (let y = 0; y < 512; y += 128) g.fillRect(18, y + 6, 28, 110);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
}

/**
 * Fixed overlay with one Three.js film reel that turns with the page scroll,
 * rests in the bottom-right corner as a scroll dial, and swings out at Contact.
 * Orthographic pixel-space camera; hidden below 640px; static under reduced motion.
 */
export default function ScrollReel() {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        if (!canvas || window.innerWidth < 640) return;

        let renderer: THREE.WebGLRenderer;
        try {
            renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
        } catch {
            return;
        }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -500, 500);
        scene.add(new THREE.AmbientLight(0xffffff, 0.9));
        const key = new THREE.DirectionalLight(0xffffff, 2.2);
        key.position.set(-1.5, 2, 3);
        scene.add(key);
        const rim = new THREE.DirectionalLight(LIME, 1.4);
        rim.position.set(2, -1, -2);
        scene.add(rim);

        const metal = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, metalness: 0.7, roughness: 0.35 });
        const lime = new THREE.MeshStandardMaterial({ color: LIME, metalness: 0.2, roughness: 0.4 });
        const paper = new THREE.MeshStandardMaterial({ color: 0xf1efea, metalness: 0.1, roughness: 0.5 });
        const filmMat = new THREE.MeshStandardMaterial({ color: 0x151515, metalness: 0.1, roughness: 0.8 });

        const reel = new THREE.Group(); // positioned and scaled per frame
        const tilt = new THREE.Group();
        const spin = new THREE.Group();
        reel.add(tilt);
        tilt.add(spin);
        scene.add(reel);

        const flangeGeo = flange();
        const f1 = new THREE.Mesh(flangeGeo, metal);
        f1.position.z = 0.3;
        const f2 = new THREE.Mesh(flangeGeo, metal);
        f2.position.z = -0.37;
        const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.56, 48), filmMat);
        roll.rotation.x = Math.PI / 2;
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.8, 24), paper);
        hub.rotation.x = Math.PI / 2;
        const ringGeo = new THREE.TorusGeometry(1, 0.035, 12, 64);
        const r1 = new THREE.Mesh(ringGeo, lime);
        r1.position.z = 0.335;
        const r2 = new THREE.Mesh(ringGeo, lime);
        r2.position.z = -0.335;
        spin.add(f1, f2, roll, hub, r1, r2);
        tilt.rotation.set(-0.55, 0.5, 0);

        // Trailing film strip (not spun with the reel), bends with scroll speed.
        const stripGeo = new THREE.PlaneGeometry(0.55, 2.4, 1, 24);
        const stripBase = stripGeo.attributes.position.array.slice() as Float32Array;
        const strip = new THREE.Mesh(
            stripGeo,
            new THREE.MeshStandardMaterial({ map: stripTexture(), side: THREE.DoubleSide, roughness: 0.8 })
        );
        strip.position.set(0.55, -1.7, 0.1);
        tilt.add(strip);

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
        const still = () => reduce.matches || document.documentElement.getAttribute("data-motion") === "off";

        let W = 0;
        let H = 0;
        const resize = () => {
            W = window.innerWidth;
            H = window.innerHeight;
            renderer.setSize(W, H, false);
            camera.left = -W / 2;
            camera.right = W / 2;
            camera.top = H / 2;
            camera.bottom = -H / 2;
            camera.updateProjectionMatrix();
            draw();
        };

        let vel = 0;
        let lastY = window.scrollY;
        let smoothVel = 0;
        let raf = 0;
        let idle = 0;

        function draw() {
            const y = window.scrollY;
            const contact = document.getElementById("contact");
            const cTop = contact ? contact.getBoundingClientRect().top + y : Infinity;

            const a = ease(clamp01(y / (H * 0.9))); // hero -> corner
            const b = ease(clamp01((y + H - cTop) / (H * 0.9))); // corner -> contact
            let nx = lerp(0.86, 0.94, a);
            let ny = lerp(0.27, 0.85, a);
            let s = lerp(1, 0.44, a);
            nx = lerp(nx, 0.11, b);
            ny = lerp(ny, 0.42, b);
            s = lerp(s, 0.95, b);

            const px = (nx - 0.5) * W;
            const py = -(ny - 0.5) * H;
            reel.position.set(px, py, 0);
            reel.scale.setScalar(s * 92);

            const turn = still() ? 0 : y * 0.0016 + b * Math.PI * 2 + idle;
            spin.rotation.z = turn;

            // strip bends with scroll speed
            const pos = stripGeo.attributes.position as THREE.BufferAttribute;
            for (let i = 0; i < pos.count; i++) {
                const by = stripBase[i * 3 + 1];
                const k = (1.2 - by) / 2.4; // 0 at the reel, 1 at the free end
                pos.setX(i, stripBase[i * 3] + Math.sin(k * 5 + idle * 2) * 0.12 * k + smoothVel * k * k * 0.8);
                pos.setZ(i, Math.sin(k * 4 + idle) * 0.1 * k);
            }
            pos.needsUpdate = true;
            renderer.render(scene, camera);
        }

        const tick = () => {
            vel = window.scrollY - lastY;
            lastY = window.scrollY;
            smoothVel = lerp(smoothVel, Math.max(-1.5, Math.min(1.5, vel / 40)), 0.15);
            if (!still()) idle += 0.006;
            draw();
            raf = requestAnimationFrame(tick);
        };

        const start = () => {
            cancelAnimationFrame(raf);
            if (still()) draw();
            else raf = requestAnimationFrame(tick);
        };
        const onVis = () => (document.hidden ? cancelAnimationFrame(raf) : start());

        resize();
        start();
        window.addEventListener("resize", resize);
        window.addEventListener("scroll", draw, { passive: true });
        document.addEventListener("visibilitychange", onVis);
        reduce.addEventListener("change", start);

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resize);
            window.removeEventListener("scroll", draw);
            document.removeEventListener("visibilitychange", onVis);
            reduce.removeEventListener("change", start);
            scene.traverse((o) => {
                const m = o as THREE.Mesh;
                m.geometry?.dispose?.();
            });
            renderer.dispose();
        };
    }, []);

    return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 hidden h-full w-full sm:block" />;
}
