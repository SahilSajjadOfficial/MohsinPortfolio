import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Stats from "./components/sections/Stats";
import Shoots from "./components/sections/Shoots";
import Skills from "./components/sections/Skills";
import Tools from "./components/sections/Tools";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";
export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-neutral-800 selection:text-white">
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 space-y-8">
        <Hero />
        <Stats />
        <Shoots />
        <Skills />
        <Tools />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}