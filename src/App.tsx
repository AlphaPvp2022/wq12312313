import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Countries from './components/Countries';
import Process from './components/Process';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Preloader from './components/Preloader';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Preloader />;
  }

  return (
    <div className="min-h-screen bg-[#101010] text-white overflow-x-hidden">
      <Hero />
      <Countries />
      <Process />
      <Team />
      <Testimonials />
      <CTA />
    </div>
  );
}

export default App;
