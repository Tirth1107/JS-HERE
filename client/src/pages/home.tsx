import { Navbar } from "@/components/layout/navbar";
import Hero from "@/components/sections/hero";
import Roadmap from "@/components/sections/roadmap";
import Projects from "@/components/sections/projects";
import SyntaxLibrary from "@/components/sections/syntax-library";
import Compiler from "@/components/sections/compiler";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Navbar />
      <Hero />
      <Roadmap />
      <Projects />
      <SyntaxLibrary />
      <Compiler />
      <Footer />
    </div>
  );
}
