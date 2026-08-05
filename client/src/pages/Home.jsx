import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Impact from "../components/Impact";
import Programs from "../components/programs";
import Gallery from "../components/Gallery";
import AboutSection from "../components/AboutSection";
import Donate from "../components/Donate";
import Volunteer from "../components/Volunteer";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import WhatsApp from "../components/WhatsApp";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Impact />
        <Programs />
        <Gallery />
        <AboutSection />
        <Donate />
        <Volunteer />
        <Contact />
      </main>

      <Footer />

      <WhatsApp />
    </>
  );
}

export default Home;
