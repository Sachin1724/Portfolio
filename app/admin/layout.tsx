import type { ReactNode } from "react";

// Access is enforced by middleware.ts (session cookie); this is only the page shell.
export const metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-bg text-fg">
            {children}
        </div>
    );
}
