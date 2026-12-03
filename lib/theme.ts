/** Returns true when the active theme resolves to dark (explicit data-theme or system preference). */
export function isDarkTheme(): boolean {
    if (typeof window === "undefined") return false;
    const attr = document.documentElement.dataset.theme;
    if (attr === "dark" || attr === "light") {
        return attr === "dark";
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

/** Flips between light and dark themes, updates data-theme, and persists to localStorage. */
export function toggleTheme(): "light" | "dark" {
    const next = isDarkTheme() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
        localStorage.setItem("theme", next);
    } catch {
        /* private mode: the choice just won't persist */
    }
    return next;
}

type ViewTransitionDoc = Document & {
    startViewTransition?: (cb: () => void) => { ready: Promise<void> };
};

/** Theme switch as a circle wipe from (x, y) via the View Transitions API; instant where unsupported or reduced motion. */
export function toggleThemeAnimated(x: number, y: number): void {
    const doc = document as ViewTransitionDoc;
    if (
        !doc.startViewTransition ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        toggleTheme();
        return;
    }
    const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
    );
    const transition = doc.startViewTransition(() => {
        toggleTheme();
    });
    transition.ready
        .then(() => {
            document.documentElement.animate(
                {
                    clipPath: [
                        `circle(0px at ${x}px ${y}px)`,
                        `circle(${radius}px at ${x}px ${y}px)`,
                    ],
                },
                {
                    duration: 400,
                    easing: "cubic-bezier(0.77, 0, 0.175, 1)",
                    pseudoElement: "::view-transition-new(root)",
                }
            );
        })
        .catch(() => {});
}
