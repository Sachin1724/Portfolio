import type { Metadata, Viewport } from "next";
import { Anton, Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { SOCIAL_LINKS } from "@/lib/constants";

// Anton (SIL OFL): heavy tall condensed display, matches the owner's reference set.
const anton = Anton({
    subsets: ["latin"],
    weight: "400",
    variable: "--font-display",
    display: "swap",
});

// Hero-only editorial serif (roman + italic).
const instrumentSerif = Instrument_Serif({
    subsets: ["latin"],
    weight: "400",
    style: ["normal", "italic"],
    variable: "--font-serif",
    display: "swap",
});

// TODO swap to self-hosted General Sans
const inter = Inter({
    subsets: ["latin"],
    variable: "--font-body",
    display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    weight: "400",
    variable: "--font-mono",
    display: "swap",
});

const SITE_URL = "https://sachidanandamallick.vercel.app";
const PAGE_TITLE = "Sachin Dada | Video Editor and Web Developer, Odisha";
const PAGE_DESCRIPTION =
    "Video editor and web developer from Odisha. Reels, brand videos, websites and online stores for creators and small businesses. Also teaches web development in Odia.";

const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sachidananda Mallick",
    alternateName: "Sachin Dada",
    jobTitle: "Video Editor and Web Developer",
    url: SITE_URL,
    sameAs: SOCIAL_LINKS.map((link) => link.url),
};

export const viewport: Viewport = {
    themeColor: [
        { media: "(prefers-color-scheme: dark)", color: "#111111" },
        { media: "(prefers-color-scheme: light)", color: "#E6E2D8" },
    ],
    colorScheme: "dark light",
};

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    keywords: [
        "Sachin Dada",
        "Sachidananda Mallick",
        "Web Developer",
        "Video Editor",
        "Freelancer",
        "Odia Tech Creator",
        "Odisha",
    ],
    openGraph: {
        title: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body
                className={`${anton.variable} ${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable} bg-paper text-ink font-body antialiased`}
            >
                <script
                    dangerouslySetInnerHTML={{
                        __html: `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}`,
                    }}
                />
                <a href="#main" className="skip-link">
                    Skip to content
                </a>
                <SmoothScroll>{children}</SmoothScroll>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(personJsonLd),
                    }}
                />
            </body>
        </html>
    );
}
