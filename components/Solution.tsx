import React, { useRef, useEffect } from 'react';
import { FEATURES } from '../constants';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScanLine } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Solution: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // 1. Parallax Bloom / Sunrise Effect (Restored)
      gsap.from(bgRef.current, {
        yPercent: -30,
        scale: 1.2,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });

      // 2. INTELLIGENT TEXT HIGHLIGHTING
      // Split text into words/spans for granular control
      const textElement = textRef.current;
      if (textElement) {
        const words = textElement.innerText.split(' ');
        textElement.innerHTML = words.map(word => `<span class="word-highlight opacity-30 transition-colors duration-500">${word} </span>`).join('');

        gsap.fromTo(".word-highlight",
          { color: "#6b7280", opacity: 0.3 },
          {
            color: "#ffffff",
            opacity: 1,
            stagger: 0.1,
            scrollTrigger: {
              trigger: textElement,
              start: "top 80%",
              end: "bottom 40%",
              scrub: 1
            }
          }
        );
      }

      // Content Entrance
      gsap.from(".feature-card", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".features-grid",
          start: "top 80%"
        }
      });

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 text-white px-6 overflow-hidden z-20 bg-[#0a0a0a]">

      {/* Background Image - Digital/Warm Magic - VERIFIED LINK */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          ref={bgRef}
          src="/6.jpg"
          alt="Golden sparkles and magic dust"
          className="w-full h-full object-cover origin-bottom"
        />
        {/* Overlay allows the sparkles to shine through */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-[#0a0a0a]/70 to-black/95"></div>
      </div>

      {/* Gradient Transitions */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#0a0a0a]/60 to-transparent z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0a0a0a]/60 to-transparent z-10 pointer-events-none"></div>

      <div className="relative z-30 max-w-6xl mx-auto solution-content">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold tracking-[0.2em] text-orange-400 uppercase mb-4 drop-shadow-sm">SoulPet AI</h2>
          <p className="font-serif text-3xl md:text-5xl leading-snug mb-8 drop-shadow-lg">
            Bring them back to reality.<br />
            <span className="text-orange-200/80 text-2xl md:text-4xl">Not on a screen, but in your room.</span>
          </p>

          {/* --- INTELLIGENT HIGHLIGHT TEXT --- */}
          <p ref={textRef} className="text-2xl md:text-3xl font-serif leading-relaxed max-w-4xl mx-auto mt-12 mb-16">
            We use generative 3D AI (Gaussian Splatting) to extract your pet's structure and motion from old 2D videos. Through Mixed Reality, they aren't just pixels; they are spatially anchored beings that interact with your real furniture.
          </p>
        </div>

        <div className="features-grid grid grid-cols-1 md:grid-cols-3 gap-12">
          {FEATURES.map((feature, idx) => (
            <div key={idx} className="feature-card flex flex-col items-center text-center group">
              <div className="w-20 h-20 rounded-2xl bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300 shadow-[0_0_30px_rgba(249,115,22,0.1)] backdrop-blur-md">
                {feature.icon}
              </div>
              <h4 className="text-xl font-serif font-medium mb-3 text-gray-100">{feature.title}</h4>
              <p className="text-sm text-gray-300 leading-relaxed max-w-xs">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};