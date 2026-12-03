import About from "@/components/About";
import Channel from "@/components/Channel";
import ClientWall from "@/components/ClientWall";
import CommandMenu from "@/components/CommandMenu";
import Contact from "@/components/Contact";
import { ContentProvider } from "@/components/ContentProvider";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Services from "@/components/Services";
import StatIndex from "@/components/StatIndex";
import Toaster from "@/components/Toaster";
import ToolsMarquee from "@/components/ToolsMarquee";
import Work from "@/components/Work";
import { getAllContent } from "@/lib/content";

// Cached at the CDN and rebuilt every 5 minutes, or at once when the admin saves (revalidatePath in the admin API).
export const revalidate = 300;

export default async function Home() {
    const content = await getAllContent();
    return (
        <ContentProvider value={content}>
            <Nav />
            <main id="main" tabIndex={-1}>
                <Hero />
                <Work />
                <ClientWall />
                <Services />
                <About />
                <Experience />
                <StatIndex />
                <ToolsMarquee />
                <Channel />
                <Contact />
            </main>
            <CommandMenu />
            <Toaster />
        </ContentProvider>
    );
}
