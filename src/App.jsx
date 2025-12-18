import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductDetails from './components/ProductDetails';
import TrustBadges from './components/TrustBadges';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  return (
    <div className="dark min-h-screen bg-background-dark text-white overflow-x-hidden">
      <Navbar />
      <main className="flex flex-col w-full">
        <Hero />
        <ProductDetails />
        <TrustBadges />
        <CallToAction />
        <Footer />
      </main>
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
