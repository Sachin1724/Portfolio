import Brands from "@/components/Brands";
import Channel from "@/components/Channel";
import CommandMenu from "@/components/CommandMenu";
import Contact from "@/components/Contact";
import { ContentProvider } from "@/components/ContentProvider";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Nav from "@/components/Nav";
import Services from "@/components/Services";
import Toaster from "@/components/Toaster";
import Work from "@/components/Work";
import { getAllContent } from "@/lib/content";

// Cached at the CDN and rebuilt every 5 minutes, or at once when the admin saves (revalidatePath in the admin API).
export const revalidate = 300;

export default async function Home() {
    const content = await getAllContent();
    return (
        <ContentProvider value={content}>
            <Nav />
            <main id="main" tabIndex={-1} className="outline-none">
                <Hero />
                <Marquee />
                <Work />
                <Brands />
                <div className="motif" aria-hidden="true" />
                <Services />
                <div className="motif" aria-hidden="true" />
                <Experience />
                <Channel />
                <Contact />
            </main>
            <CommandMenu />
            <Toaster />
        </ContentProvider>
    );
}
