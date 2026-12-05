import { ShopProvider } from './context/ShopContext';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { useScrollReveal } from './hooks/useScrollReveal';

import Loader from './components/Loader';
import Particles from './components/Particles';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandSection from './components/BrandSection';
import TechSection from './components/TechSection';
import CollectionSection from './components/CollectionSection';
import ProductSection from './components/ProductSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Modal from './components/Modal';

export default function App() {
  const reducedMotion = usePrefersReducedMotion();
  useScrollReveal(reducedMotion);

  return (
    <ShopProvider>
      <Loader />
      {!reducedMotion && <Particles />}
      <Navbar />

      <main>
        <Hero />
        <BrandSection />
        <TechSection />
        <CollectionSection />
        <ProductSection />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
      <CartDrawer />
      <Modal />
    </ShopProvider>
  );
}
