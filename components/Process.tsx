import React, { useRef, useEffect } from 'react';
import { PROCESS_STEPS } from '../constants';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Process: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const steps = PROCESS_STEPS.length;

      gsap.to(trackRef.current, {
        xPercent: -100 * (steps - 1) / steps,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${(sectionRef.current?.offsetWidth || 0) * (steps)}`
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen bg-[#0a0a0a] overflow-hidden flex flex-col justify-center border-t border-white/5">
      <div className="absolute inset-0 z-0">
        <img src="/aa.jpg" alt="Background" className="w-full h-full object-cover opacity-30" />
        <div className=""></div>
      </div>

      {/* Gradient Transitions */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#0a0a0a]/60 to-transparent z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0a0a0a]/60 to-transparent z-10 pointer-events-none"></div>

      {/* Header (Absolute) */}
      <div className="absolute top-12 left-0 w-full z-20 text-center">
        <h2 className="text-sm font-bold tracking-[0.2em] text-orange-500 uppercase mb-2">The Journey</h2>
        <h3 className="font-serif text-3xl text-white">How it works</h3>
      </div>

      {/* Horizontal Track */}
      <div ref={trackRef} className="flex h-[70vh] w-[300%]">
        {PROCESS_STEPS.map((step, index) => (
          <div key={step.id} className="w-screen h-full flex items-center justify-center p-6 md:p-20 relative border-r border-white/5">

            <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Image Side */}
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <div className="absolute top-6 left-6 z-10 bg-black/60 backdrop-blur border border-white/20 px-4 py-2 rounded-full text-white font-mono">
                  STEP 0{step.id}
                </div>
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>

              {/* Text Side */}
              <div className="space-y-6">
                <h4 className="font-serif text-5xl md:text-7xl text-white leading-tight">
                  {step.title}
                </h4>
                <p className="text-xl text-gray-400 max-w-md leading-relaxed">
                  {step.description}
                </p>
                <div className="flex items-center gap-4 text-orange-500 font-medium">
                  <span>Explore Step</span>
                  <ArrowRight size={20} />
                </div>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Helper text */}
      <div className="absolute bottom-12 w-full text-center text-white/20 text-sm animate-pulse">
        SCROLL TO CONTINUE THE JOURNEY
      </div>

    </section>
  );
};