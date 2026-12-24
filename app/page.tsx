import Brands from "@/components/Brands";
import Channel from "@/components/Channel";
import CommandMenu from "@/components/CommandMenu";
import Contact from "@/components/Contact";
import { ContentProvider } from "@/components/ContentProvider";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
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
                <div className="mx-auto flex w-full max-w-[2400px] flex-col sm:gap-3 sm:px-5 sm:pb-3 sm:pt-3 lg:gap-4 lg:px-8">
                    <div className="section-card">
                        <Marquee />
                    </div>
                    <div className="section-card">
                        <Work />
                    </div>
                    <div className="section-card">
                        <Brands />
                    </div>
                    <div className="section-card">
                        <Services />
                    </div>
                    <div className="section-card">
                        <Experience />
                    </div>
                    <div className="section-card">
                        <Channel />
                    </div>
                    <div className="section-card">
                        <Contact />
                    </div>
                </div>
            </main>
            {/* Outside <main> so it stays the page's footer landmark. */}
            <div className="mx-auto w-full max-w-[2400px] sm:px-5 sm:pb-3 lg:px-8">
                <div className="section-card">
                    <Footer />
                </div>
            </div>
            <CommandMenu />
            <Toaster />
        </ContentProvider>
    );
}
