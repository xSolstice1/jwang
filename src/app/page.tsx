import Approach from "@/components/Approach";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Fun from "@/components/Fun";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Palette from "@/components/Palette";
import Skills from "@/components/Skills";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <Nav />
      <Palette />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Fun />
        <Approach />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
