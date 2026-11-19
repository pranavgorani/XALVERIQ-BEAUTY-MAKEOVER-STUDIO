import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TaglineBand from '@/components/TaglineBand';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import About from '@/components/About';
import VideoSection from '@/components/VideoSection';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Instagram from '@/components/Instagram';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        {/* 1. Hero */}
        <Hero />

        {/* 2. Tagline Band */}
        <TaglineBand />

        {/* 3. Services */}
        <Services />

        {/* 4. Portfolio / The Ellara Edit */}
        <Portfolio />

        {/* 5. About */}
        <About />

        {/* 6. Video / Film */}
        <VideoSection />

        {/* 7. FAQ */}
        <FAQ />

        {/* 8. Contact / Appointment Request */}
        <Contact />

        {/* 9. Instagram Grid */}
        <Instagram />
      </main>
      {/* 10. Footer */}
      <Footer />
    </>
  );
}
