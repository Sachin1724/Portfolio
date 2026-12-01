/** Cloudflare bindings and secrets (OpenNext exposes them on this global symbol); undefined elsewhere. */
export function cfEnv(): Record<string, any> | undefined {
    return (globalThis as any)[Symbol.for("__cloudflare-context__")]?.env;
}
