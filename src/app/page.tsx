import About from "@/components/About";
import BackgroundMesh from "@/components/BackgroundMesh";
import Contact, { Footer } from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Sidebar from "@/components/Sidebar";
import Skills from "@/components/Skills";
import SmoothScroll from "@/components/SmoothScroll";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <SmoothScroll>
      <BackgroundMesh />
      <Sidebar />
      <div className="lg:ml-[260px]">
        <main className="pt-16 lg:pt-0">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
      <WhatsAppButton />
    </SmoothScroll>
  );
}
