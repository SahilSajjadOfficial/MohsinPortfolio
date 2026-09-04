import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Stats from "./components/sections/Stats";
import Shoots from "./components/sections/Shoots";
import PortfolioSections from "./components/sections/PortfolioSections";
import Skills from "./components/sections/Skills";
import Tools from "./components/sections/Tools";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";
export default function App() {
  return (
    <div className="site-shell min-h-screen text-stone-100 selection:bg-amber-300 selection:text-stone-950">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="ambient-light ambient-light--top" aria-hidden="true" />
      <div className="ambient-light ambient-light--side" aria-hidden="true" />
      <Navbar />
      <main id="main-content" className="relative z-10 mx-auto max-w-[78rem] px-5 sm:px-8 lg:px-10">
        <Hero />
        <Stats />
        <Shoots />
        <PortfolioSections />
        <Skills />
        <Tools />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
