import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

import Features from './components/Features';
import Destinations from './components/Destinations';
import Planner from './components/Planner';
import About from './components/About';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Hero />
        <Destinations />
        <Planner />
        <About />
        <Features /> {/* Keeping Features at bottom or moving it as per flow, putting it last for now as "extra" info */}
        <Pricing />
        <Footer />
      </main>
    </div>
  );
}

export default App;
