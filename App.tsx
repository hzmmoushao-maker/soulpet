import React, { useState, useEffect, useRef } from 'react';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Solution } from './components/Solution';
import { CoreTech } from './components/CoreTech';
import { Process } from './components/Process';
import { IntakeModal } from './components/IntakeModal';
import { Logo } from './components/Logo';
import { InvestorDeck } from './components/InvestorDeck';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Footer Animations
      gsap.from(footerRef.current?.querySelector('h2') || null, {
        y: 50,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 70%"
        }
      });

      gsap.from(footerRef.current?.querySelector('p') || null, {
        y: 30,
        opacity: 0,
        duration: 1.5,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 70%"
        }
      });

      gsap.to(footerRef.current?.querySelector('img') || null, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });

    }, footerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F5F7] selection:bg-orange-500/30">

      {/* Navigation / Header */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 text-white flex justify-between items-center pointer-events-none mix-blend-difference">
        <div className="flex items-center gap-3 pointer-events-auto cursor-pointer">
          <Logo className="scale-75" />
          <span className="font-medium tracking-wide">SoulPet</span>
        </div>
        {/* <button
          onClick={() => setIsModalOpen(true)}
          className="pointer-events-auto px-6 py-2 border border-white/30 rounded-full text-sm hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-md"
        >
          Check Eligibility
        </button> */}
      </nav>

      <main>
        <Hero />
        <Problem />
        <Solution />
        <CoreTech />
        <Process />
        <InvestorDeck />

        {/* Footer / Final CTA Section */}
        <section ref={footerRef} className="py-80 px-6 text-center relative overflow-hidden">

          {/* Background Image - Sunset / Peaceful - VERIFIED LINK */}
          <div className="absolute inset-0 z-0">
            <img
              src="/5.jpg"
              alt="Footer background"
              className="w-full h-full object-cover scale-125"
            />
            {/* Lighter overlay so the sunset colors are visible */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60"></div>
          </div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="font-serif text-5xl md:text-6xl mb-8 text-white drop-shadow-xl">Love never ends.<br />So are they.</h2>



            <div className="mt-20 text-xs text-gray-300 flex justify-center gap-8 drop-shadow-md">
              <span>© 2025 SoulPet Inc.</span>
              <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </section>
      </main>

      <IntakeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default App;