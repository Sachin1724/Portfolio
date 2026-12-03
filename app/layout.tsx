import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { SOCIAL_LINKS } from "@/lib/constants";

const bricolage = Bricolage_Grotesque({
    subsets: ["latin"],
    axes: ["opsz", "wdth"],
    variable: "--font-sans",
    display: "swap",
});

const instrumentSerif = Instrument_Serif({
    subsets: ["latin"],
    weight: "400",
    style: "italic",
    variable: "--font-serif",
    display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    weight: ["400", "500"],
    variable: "--font-mono",
    display: "swap",
});

const SITE_URL = "https://iamsachindada.com";
const PAGE_TITLE = "Sachin Dada, independent developer and product builder";
const PAGE_DESCRIPTION =
    "I'm Sachidananda Mallick. I design and ship production sites with Next.js, TypeScript and Node.js, from the first sketch to the deploy. 10+ client projects so far.";

const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sachidananda Mallick",
    alternateName: "Sachin Dada",
    jobTitle: "Independent developer and product builder",
    url: SITE_URL,
    sameAs: SOCIAL_LINKS.map((link) => link.url),
};

export const viewport: Viewport = {
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#F4F3EE" },
        { media: "(prefers-color-scheme: dark)", color: "#0D0D0D" },
    ],
    colorScheme: "light dark",
};

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    keywords: [
        "Sachin Dada",
        "Sachidananda Mallick",
        "Independent developer and product builder",
        "Next.js Developer",
        "TypeScript",
        "Freelancer",
        "Odisha",
    ],
    openGraph: {
        title: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        type: "website",
        url: SITE_URL,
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
                className={`${bricolage.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} bg-bg text-fg font-sans antialiased`}
            >
                <script
                    dangerouslySetInnerHTML={{
                        __html: `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="light"}`,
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
