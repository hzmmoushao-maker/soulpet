import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PROBLEM_CARDS = [
  {
    id: 1,
    subtitle: "PHYSICAL VOID",
    title: "The Empty Corner",
    description: "Photos are flat. They can't fill the silence of the hallway or the empty spot on the sofa where they always slept.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000&auto=format&fit=crop" // Empty minimalist room
  },
  {
    id: 2,
    subtitle: "MISSING ENERGY",
    title: "Loss of Presence",
    description: "We miss their energy, not just their image. A static photo cannot capture the excitement of a greeting at the door.",
    image: "https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?q=80&w=1000&auto=format&fit=crop" // Running dog
  },
  {
    id: 3,
    subtitle: "UNSAID GOODBYES",
    title: "Lack of Closure",
    description: "The sudden absence leaves a lasting scar. Many are left without the chance for one last interaction to say goodbye.",
    image: "https://images.unsplash.com/photo-1510771463146-e89e6e86560e?q=80&w=1000&auto=format&fit=crop" // Dog looking up / soulful
  }
];

export const Problem: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Simple Stagger Entrance for Cards
      gsap.from((cardsRef.current?.children as unknown as Element[]) || [], {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 px-6 bg-[#0a0a0a] overflow-hidden">

      {/* Background Image - Persistent but dimmed */}
      <div className="absolute inset-0 z-0">
        <img
          src="/4.jpg"
          alt="Background"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-[#0a0a0a]/30"></div>
      </div>

      {/* Gradient Transitions */}
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-[#0a0a0a]/60 to-transparent z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#0a0a0a]/60 to-transparent z-10 pointer-events-none"></div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-sm font-bold tracking-[0.2em] text-orange-500 uppercase mb-4">The Limitation of 2D</h2>
          <h3 className="font-serif text-3xl md:text-5xl text-white">Why photos are not enough.</h3>
        </div>

        {/* The Cards */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROBLEM_CARDS.map((card) => (
            <div
              key={card.id}
              className="relative h-[500px] w-full rounded-2xl overflow-hidden group border border-white/10 bg-[#0a0a0a]"
            >
              <div className="absolute inset-0 z-0">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0 opacity-60 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500"></div>
              </div>

              <div className="absolute bottom-0 left-0 w-full p-8 z-10 flex flex-col justify-end h-full">
                <span className="text-orange-500 font-bold tracking-widest text-xs uppercase mb-3">
                  {card.subtitle}
                </span>
                <h4 className="font-serif text-3xl text-white mb-4 leading-tight">
                  {card.title}
                </h4>
                <p className="text-gray-300 text-base leading-relaxed opacity-90 group-hover:text-white transition-colors">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};