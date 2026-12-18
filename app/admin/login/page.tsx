"use client";

import { useState } from "react";

export default function AdminLogin() {
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setBusy(true);
        setError("");
        const res = await fetch("/api/admin/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ password }),
        });
        if (res.ok) {
            window.location.href = "/admin";
            return;
        }
        setError(((await res.json().catch(() => ({}))) as { error?: string }).error ?? "Could not sign in");
        setBusy(false);
    };

    return (
        <main className="flex min-h-screen items-center justify-center px-6">
            <form onSubmit={submit} className="w-full max-w-sm">
                <h1 className="m-0 mb-2 font-display text-4xl uppercase">Admin</h1>
                <p className="mb-6 mt-0 font-mono text-[12px] uppercase tracking-[0.02em] text-muted">Sign in to edit the site</p>
                <label className="block">
                    <span className="mb-1 block font-mono text-[12px] uppercase text-muted">Password</span>
                    <input
                        type="password"
                        autoFocus
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full border border-hair bg-surface px-3 py-3 text-fg outline-none focus:border-rule"
                    />
                </label>
                {error ? <p className="mt-3 text-[14px] font-medium text-fg underline decoration-mark">{error}</p> : null}
                <button
                    type="submit"
                    disabled={busy || !password}
                    className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center rounded-[2px] border border-rule bg-accent px-5 font-sans text-[15px] font-medium text-[#111111] disabled:opacity-50"
                >
                    {busy ? "Signing in..." : "Sign in"}
                </button>
            </form>
        </main>
    );
}
