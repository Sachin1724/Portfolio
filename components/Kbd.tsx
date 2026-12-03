import type { ReactNode } from "react";

/** Small keycap used for shortcut hints. Echoes the 3D keycaps in the hero. */
export default function Kbd({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    return <kbd className={`kbd ${className}`.trim()}>{children}</kbd>;
}
