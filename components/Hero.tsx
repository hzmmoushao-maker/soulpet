import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Logo } from './Logo';

// Helper to split text for typewriter effect
const TypewriterText = ({ text }: { text: string }) => (
  <>
    {text.split('').map((char, i) => (
      <span key={i} className="typewriter-char opacity-0 inline-block">
        {char === ' ' ? '\u00A0' : char}
      </span>
    ))}
  </>
);

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const titleWrapperRef = useRef<HTMLHeadingElement>(null); // For Entrance
  const titleTextRef = useRef<HTMLSpanElement>(null);      // For Fly-through

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Initial Entrance Animation
      const tl = gsap.timeline();

      tl.from(imageRef.current, {
        opacity: 0,
        scale: 1.1,
        duration: 2,
        ease: "power2.out"
      })
        // Animate the WRAPPER (h1) for entrance
        .from(titleWrapperRef.current, {
          opacity: 0,
          y: 20,
          duration: 0.8,
          ease: "back.out(1.7)"
        }, "-=1.5")
        .from(".uppercase span", {
          opacity: 0,
          y: 20,
          duration: 0.8,
          stagger: 0.1,
          ease: "back.out(1.7)"
        }, "-=0.6")
        .to(".typewriter-char", {
          opacity: 1,
          duration: 0.05,
          stagger: 0.02,
          ease: "none"
        }, "-=0.4");


      // 2. ScrollTrigger: Text Fly-through (Targeting Inner Span)
      // Since entrance animates the wrapper, this timeline can safely control the inner span's scale/opacity
      // without fighting the entrance animation's opacity control.
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=150%",
          pin: true,
          scrub: 1,
          anticipatePin: 1
        }
      });

      // Scale up the INNER TEXT
      scrollTl.to(titleTextRef.current, {
        scale: 15,             // Reduced from 50 to 15 to prevent GPU texture overload (flashing)
        opacity: 0,            // Fade out
        filter: "blur(20px)",
        ease: "power2.in",
        duration: 2
      })
        // Fade out other elements
        .to([textRef.current?.querySelectorAll("p, div") || []], {
          opacity: 0,
          y: -50,
          scale: 1.5,
          duration: 0.5
        }, "<");

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden flex flex-col justify-center items-center bg-[#050505] will-change-transform">

      {/* Background Image: Cozy living room with dog - VERIFIED LINK */}
      <div ref={imageRef} className="absolute inset-0 z-0">
        <img
          src="/66.jpg"
          alt="Golden Retriever looking up in cozy home"
          className="w-full h-full object-cover"
        />
        {/* Overlay: Lighter at the bottom to show image, darker at top for nav */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-[#050505]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center px-6" ref={textRef}>
        <div className="flex justify-center mb-8">
          <Logo className="scale-150" />
        </div>

        {/* H1 is the Wrapper (Entrance) */}
        {/* Inner Span is the Styled Text (Fly-through) */}
        <h1
          ref={titleWrapperRef}
          className="font-serif text-5xl md:text-7xl lg:text-9xl font-medium tracking-tight mb-6 drop-shadow-2xl"
        >
          <span
            ref={titleTextRef}
            className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-yellow-100 via-orange-100 to-amber-200"
          >
            SoulPet
          </span>
        </h1>

        <p className="text-xl md:text-3xl text-white font-light max-w-3xl mx-auto leading-relaxed mb-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          <TypewriterText text="Because the house feels too quiet without them." />
          <br className="hidden md:block" />
          <TypewriterText text="Bring them back to their favorite spot, right where they belong." />
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center text-sm tracking-widest uppercase text-gray-300 font-medium drop-shadow-md">
          <span>Mixed Reality Memorial</span>
          <span className="hidden md:block text-orange-400">•</span>
          <span>Spatial AI</span>
          <span className="hidden md:block text-orange-400">•</span>
          <span>Eternal Bond</span>
        </div>

        <div className="mt-16 animate-bounce opacity-80 text-orange-200">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mx-auto shadow-black drop-shadow-lg">
            <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
          </svg>
        </div>
      </div>
    </section>
  );
};