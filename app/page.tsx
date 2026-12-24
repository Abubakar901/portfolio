import Footer from "@/components/Footer/Footer";
import Introduction from "@/components/Introduction/Introduction";
import Navbar from "@/components/Navbar/Navbar";
import Projects from "@/components/Projects/Projects";
import Skills from "@/components/Skills/Skills";
import TabSection from "@/components/TabSection/TabSection";


export default function Home() {
  return (
    <>
      {/* <Navbar /> */}
      <main className="mt-20 flex flex-col flex-1 gap-6 sm:gap-8 md:gap-10">
        <Introduction />
        <TabSection />
        <Projects />
        <Skills />
        <Footer />
      </main>
    </>
  );
}
