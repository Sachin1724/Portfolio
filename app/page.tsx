import About from "@/components/About";
import { ContentProvider } from "@/components/ContentProvider";
import { getAllContent } from "@/lib/content";
import Brands from "@/components/Brands";
import Channel from "@/components/Channel";
import CinemaLayer from "@/components/CinemaLayer";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import GroundWipe from "@/components/GroundWipe";
import Hero from "@/components/Hero";
import LimeCurtain from "@/components/LimeCurtain";
import Nav from "@/components/Nav";
import Process from "@/components/Process";
import ScrollReel from "@/components/ScrollReel";
import Services from "@/components/Services";
import StatIndex from "@/components/StatIndex";
import Timeline from "@/components/Timeline";
import ToolsMarquee from "@/components/ToolsMarquee";
import Work from "@/components/Work";

export const dynamic = "force-dynamic";

export default async function Home() {
    const content = await getAllContent();
    return (
        <ContentProvider value={content}>
            <CinemaLayer />
            <ScrollReel />
            <Nav />
            <Timeline />
            <main id="main" tabIndex={-1}>
                <Hero />
                <Brands />
                <ToolsMarquee />
                <Work />
                <GroundWipe fromGround="ink" toGround="paper">
                    <About />
                </GroundWipe>
                <Experience />
                <GroundWipe fromGround="paper" toGround="ink">
                    <Channel />
                </GroundWipe>
                <GroundWipe fromGround="ink" toGround="paper">
                    <StatIndex />
                </GroundWipe>
                <GroundWipe fromGround="paper" toGround="ink">
                    <Services />
                </GroundWipe>
                <GroundWipe fromGround="ink" toGround="paper">
                    <Process />
                </GroundWipe>
                <LimeCurtain />
                <GroundWipe fromGround="paper" toGround="ink">
                    <Contact />
                </GroundWipe>
            </main>
        </ContentProvider>
    );
}
