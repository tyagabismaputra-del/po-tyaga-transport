import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Fleet from "./components/Fleet";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import { useReveal } from "./hooks/useReveal";

export default function App() {
  useReveal();

  return (
    <div className="min-h-screen bg-white font-sans text-navy-900 antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Fleet />
        <Process />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
