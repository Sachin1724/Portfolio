/** @type {import('next').NextConfig} */
const nextConfig = {
    // QA builds set NEXT_DIST_DIR=.next-qa so they never clobber a running `next dev`.
    distDir: process.env.NEXT_DIST_DIR || ".next",
    eslint: {
        // Warning: This allows production builds to successfully complete even if
        // your project has ESLint errors.
        ignoreDuringBuilds: true,
    },
    images: {
        formats: ["image/avif", "image/webp"],
        // Resized images are immutable per URL, so let the CDN keep them for a year.
        minimumCacheTTL: 31536000,
    },
    poweredByHeader: false,
    compress: true,
    async headers() {
        const security = [
            { key: "X-Content-Type-Options", value: "nosniff" },
            { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
            { key: "X-Frame-Options", value: "SAMEORIGIN" },
            { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ];
        return [
            { source: "/:path*", headers: security },
            // Public files: 30 days at the CDN and browser, then revalidate in the background for a day.
            {
                source: "/assets/:path*",
                headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
            },
            // Never cache the admin or its API.
            {
                source: "/admin/:path*",
                headers: [
                    { key: "Cache-Control", value: "no-store" },
                    { key: "X-Robots-Tag", value: "noindex, nofollow" },
                ],
            },
            { source: "/api/:path*", headers: [{ key: "Cache-Control", value: "no-store" }] },
        ];
    },
};

export default nextConfig;
