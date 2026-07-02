import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import WhyChoose from './components/WhyChoose.jsx';
import Services from './components/Services.jsx';
import PromoPoster from './components/PromoPoster.jsx';
import Pricing from './components/Pricing.jsx';
import Testimonials from './components/Testimonials.jsx';
import Gallery from './components/Gallery.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import FloatingButtons from './components/FloatingButtons.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PromoPoster />
        <Pricing />
        <About />
        <Services />
        <WhyChoose />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
