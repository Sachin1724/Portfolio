/** Shows a short toast. Rendered by components/Toaster.tsx (aria-live polite). */
export function showToast(message: string): void {
    if (typeof window === "undefined") return;
    window.dispatchEvent(new CustomEvent("toast:show", { detail: message }));
}
