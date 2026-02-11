
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import SageConcierge from './components/SageConcierge';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';
import ValueProp from './components/ValueProp';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#fefce8] selection:bg-gold/30 selection:text-crimson">
      <Navbar />

      <main>
        <Hero />

        <ValueProp />

        <MenuSection />

        <SageConcierge />

        <LocationSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;
