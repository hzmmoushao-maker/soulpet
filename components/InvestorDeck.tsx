import { ArrowUpRight, Globe, Users, TrendingUp, Target, Heart, PieChart } from 'lucide-react';
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

export const InvestorDeck: React.FC = () => {
    const marketRef = useRef<HTMLDivElement>(null);
    const tractionRef = useRef<HTMLDivElement>(null);
    const teamRef = useRef<HTMLDivElement>(null);
    const financialsRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Three.js Background Effect
    useEffect(() => {
        if (!canvasRef.current) return;

        // Scene Setup
        const scene = new THREE.Scene();
        // Determine camera distance based on viewport to cover screen properly
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 10;

        const renderer = new THREE.WebGLRenderer({
            canvas: canvasRef.current,
            alpha: true,
            antialias: true
        });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Geometry & Material
        const geometry = new THREE.PlaneGeometry(30, 30, 64, 64);
        const material = new THREE.MeshBasicMaterial({
            color: 0x444444,
            wireframe: true,
            transparent: true,
            opacity: 0.15,
            side: THREE.DoubleSide
        });

        const mesh = new THREE.Mesh(geometry, material);
        // Tilt slightly for depth effect
        mesh.rotation.x = -Math.PI / 6;
        scene.add(mesh);

        // Interaction State
        const mouse = { x: 0, y: 0 };

        const handleMouseMove = (event: MouseEvent) => {
            // Normalize mouse coordinates (-1 to 1)
            mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
            mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        };
        window.addEventListener('mousemove', handleMouseMove);

        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener('resize', handleResize);

        // Animation Loop
        const clock = new THREE.Clock();

        // Store original positions if needed, but for simple wave we can compute from UVs or just indices
        // Here we just modify Z based on X/Y

        let animationFrameId: number;

        const animate = () => {
            const time = clock.getElapsedTime();
            const positionAttribute = geometry.attributes.position;
            const count = positionAttribute.count;

            for (let i = 0; i < count; i++) {
                const x = positionAttribute.getX(i);
                const y = positionAttribute.getY(i);

                // 1. Base Sine Wave (Liquid Surface)
                // Use x and y to create rolling waves
                let z = Math.sin(x * 0.5 + time * 0.5) * 0.5 + Math.sin(y * 0.3 + time * 0.5) * 0.5;

                // 2. Mouse Ripple Interaction
                // Convert mouse screen coords to roughly world coords at z=0 plane
                // Approx mapping depending on camera Z and FOV
                const mouseWorldX = mouse.x * 12; // Tweaked for FoV 75, Z=10
                const mouseWorldY = mouse.y * 8;

                const dist = Math.sqrt((x - mouseWorldX) ** 2 + (y - mouseWorldY) ** 2);

                // Add ripple if close
                if (dist < 5) {
                    // Amplitude decays with distance
                    const ripple = Math.cos(dist * 3 - time * 2) * (5 - dist) * 0.3;
                    z += ripple;
                }

                positionAttribute.setZ(i, z);
            }

            positionAttribute.needsUpdate = true;

            // Subtle mesh rotation
            mesh.rotation.z = Math.sin(time * 0.1) * 0.1;

            renderer.render(scene, camera);
            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
            geometry.dispose();
            material.dispose();
            renderer.dispose();
        };
    }, []);

    useEffect(() => {
        // Investment Bars (existing)
        const bars = document.querySelectorAll('.fund-bar');
        bars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            gsap.to(bar, {
                width: width,
                duration: 1.5,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: bar,
                    start: "top 85%"
                }
            });
        });

        const ctx = gsap.context(() => {

            // 1. MARKET SECTION: "The 3D Unfold" (Deal from stack)
            // Setup initial 3D state
            gsap.set(".market-stat", {
                transformPerspective: 1000,
                transformOrigin: "center top",
                rotationX: -60,
                opacity: 0,
                y: -100,
                scale: 0.8
            });

            gsap.to(".market-stat", {
                scrollTrigger: {
                    trigger: marketRef.current,
                    start: "top 60%",
                    end: "bottom 80%",
                    scrub: 1 // Tie to scroll for that "dealing" feel
                },
                rotationX: 0,
                opacity: 1,
                y: 0,
                scale: 1,
                stagger: 0.2, // Deal them out one by one
                ease: "back.out(1.7)"
            });


            // 2. TRACTION SECTION: "The Velocity Skew" (High Speed Entry)
            // Left Items
            gsap.from(tractionRef.current?.querySelectorAll('.traction-item') || [], {
                x: -200,
                opacity: 0,
                skewX: 20, // Heavy skew for speed feel
                duration: 1,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: tractionRef.current,
                    start: "top 70%"
                }
            });
            // Right Chart
            gsap.from(tractionRef.current?.querySelector('.growth-chart') || [], {
                x: 200,
                opacity: 0,
                skewX: -20,
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: tractionRef.current,
                    start: "top 70%"
                }
            });


            // 3. TEAM SECTION: "The Anti-Gravity Float" (Chaos to Order)
            // Randomly scatter them first
            gsap.from(teamRef.current?.querySelectorAll('.team-member') || [], {
                y: () => Math.random() * 200 - 100, // Random vertical float
                x: () => Math.random() * 100 - 50,  // Random horizontal float
                opacity: 0,
                scale: 0.5,
                filter: "blur(10px)", // Start blurry
                duration: 1.5,
                stagger: 0.1,
                ease: "elastic.out(1, 0.75)", // Magnet snap effect
                scrollTrigger: {
                    trigger: teamRef.current,
                    start: "top 70%"
                }
            });

            // 4. FINANCIALS: "Slot Machine" Roll up
            gsap.from(financialsRef.current?.querySelectorAll('.financial-item') || [], {
                y: 100,
                opacity: 0,
                rotationX: -45,
                duration: 0.8,
                stagger: 0.1,
                ease: "circ.out",
                scrollTrigger: {
                    trigger: financialsRef.current,
                    start: "top 75%"
                }
            });

        });

        return () => ctx.revert();
    }, []);

    return (
        <div className="bg-[#050505] text-white relative">
            <canvas ref={canvasRef} className="fixed inset-0 w-full h-full z-[1] pointer-events-none mix-blend-screen opacity-40" />

            {/* Gradient Transition (Top only as it's a long scroll) */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#0a0a0a]/60 to-transparent z-20 pointer-events-none"></div>


            {/* 4. MARKET SIZE AND OPPORTUNITY */}
            <section ref={marketRef} className="relative py-24 px-6 border-t border-white/5 overflow-hidden bg-[#0a0a0a]">

                <div className="relative z-10 max-w-7xl mx-auto">
                    <div className="mb-16 text-center">
                        <h2 className="text-sm font-bold tracking-[0.2em] text-orange-500 uppercase mb-4">Market Opportunity</h2>
                        <h3 className="font-serif text-4xl md:text-5xl text-white mb-6">A $200B Industry Meets Generative AI</h3>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            The intersection of the booming pet economy and spatial computing creates a unique blue ocean opportunity.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="market-stat p-8 rounded-2xl bg-[#121212] border border-white/10 text-center hover:border-orange-500/30 transition-colors">
                            <div className="text-5xl font-mono text-white mb-2">$186B</div>
                            <div className="text-sm text-gray-500 uppercase tracking-widest mb-4">TAM: Global Funeral Service</div>
                            <p className="text-gray-400 text-sm">Projected 2029 market size with 7.8% CAGR driven by aging populations.</p>
                        </div>
                        <div className="market-stat p-8 rounded-2xl bg-[#121212] border border-white/10 text-center hover:border-orange-500/30 transition-colors">
                            <div className="text-5xl font-mono text-orange-500 mb-2">$53.5B</div>
                            <div className="text-sm text-gray-500 uppercase tracking-widest mb-4">SAM: Digital Immortality</div>
                            <p className="text-gray-400 text-sm">14.4% CAGR. 72% of consumers interested in digital legacy preservation.</p>
                        </div>
                        <div className="market-stat p-8 rounded-2xl bg-[#121212] border border-white/10 text-center hover:border-orange-500/30 transition-colors">
                            <div className="text-5xl font-mono text-white mb-2">$59B</div>
                            <div className="text-sm text-gray-500 uppercase tracking-widest mb-4">SOM: VR Mental Health</div>
                            <p className="text-gray-400 text-sm">Explosive 34% growth sector. Digital grief therapy as entry point.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. TRACTION */}
            <section ref={tractionRef} className="relative py-24 px-6 bg-[#0a0a0a] overflow-hidden">

                <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
                    <div className="flex-1 space-y-8">
                        <h2 className="text-sm font-bold tracking-[0.2em] text-orange-500 uppercase">Market Validation</h2>
                        <h3 className="font-serif text-4xl md:text-5xl text-white leading-tight">
                            Strong market signals from early movers & B2B channels.
                        </h3>
                        <div className="space-y-6">
                            <div className="traction-item flex items-center gap-6 p-4 rounded-xl bg-white/5 border border-white/10">
                                <div className="w-12 h-12 rounded-full bg-orange-500/20 text-orange-500 flex items-center justify-center">
                                    <Globe size={20} />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-white">10,000+</div>
                                    <div className="text-sm text-gray-400">Competitor Users (2 Mo.)</div>
                                </div>
                            </div>
                            <div className="traction-item flex items-center gap-6 p-4 rounded-xl bg-white/5 border border-white/10">
                                <div className="w-12 h-12 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center">
                                    <ArrowUpRight size={20} />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-white">20%</div>
                                    <div className="text-sm text-gray-400">Online Funeral Adoption</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="growth-chart flex-1 w-full bg-[#151515] aspect-square rounded-2xl border border-white/10 p-8 flex items-end relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-t from-orange-900/10 to-transparent"></div>
                        {/* Abstract chart visual */}
                        <div className="flex items-end gap-4 w-full h-2/3">
                            <div className="flex-1 bg-white/10 h-[20%] rounded-t-lg transition-all duration-1000 group-hover:h-[25%]"></div>
                            <div className="flex-1 bg-white/10 h-[35%] rounded-t-lg transition-all duration-1000 group-hover:h-[40%]"></div>
                            <div className="flex-1 bg-white/10 h-[45%] rounded-t-lg transition-all duration-1000 group-hover:h-[55%]"></div>
                            <div className="flex-1 bg-white/20 h-[60%] rounded-t-lg transition-all duration-1000 group-hover:h-[70%]"></div>
                            <div className="flex-1 bg-gradient-to-t from-orange-600 to-orange-400 h-[85%] rounded-t-lg shadow-[0_0_30px_rgba(249,115,22,0.3)] transition-all duration-1000 group-hover:h-[95%]"></div>
                        </div>
                        <div className="absolute top-8 left-8">
                            <div className="text-xs font-mono text-gray-500 mb-2">GROWTH CHART</div>
                            <div className="text-xl font-bold text-white">Q4 2024</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 7. TEAM */}
            <section ref={teamRef} className="relative py-24 px-6 border-t border-white/5 overflow-hidden bg-[#0a0a0a]">

                <div className="relative z-10 max-w-7xl mx-auto text-center">
                    <div className="mb-16">
                        <h2 className="text-sm font-bold tracking-[0.2em] text-orange-500 uppercase mb-4">The Team</h2>
                        <h3 className="font-serif text-4xl md:text-5xl text-white">Built by ex-DeepMind & Pixar</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center bg-[#0a0a0a] p-8 rounded-3xl border border-white/5">
                        {[
                            { name: "Dr. Sarah Chen", role: "CEO & Founder", desc: "PhD in Computer Vision. Ex-Google Brain led the NeRF integration team.", color: "bg-blue-500/20" },
                            { name: "Marcus Thorne", role: "Creative Director", desc: "15 years at Pixar. Character animation lead for 'Up' and 'Soul'.", color: "bg-orange-500/20" },
                            { name: "David Kim", role: "CTO", desc: "Principal Engineer at Unity. Specialist in mobile AR optimization and spatial mapping.", color: "bg-purple-500/20" }
                        ].map((member, i) => (
                            <div key={i} className="team-member flex flex-col items-center p-6 rounded-2xl hover:bg-white/5 transition-colors">
                                <div className={`w-24 h-24 rounded-full ${member.color} mb-6 border border-white/10 flex items-center justify-center`}>
                                    <Users size={32} className="text-white/70" />
                                </div>
                                <h4 className="text-xl font-medium text-white mb-2">{member.name}</h4>
                                <div className="text-xs uppercase tracking-widest text-orange-400 mb-4">{member.role}</div>
                                <p className="text-sm text-gray-400 leading-relaxed max-w-xs">{member.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                        <div className="team-member p-6 rounded-2xl bg-white/5 border border-white/10">
                            <h4 className="text-lg font-bold text-white mb-2">Strategic Advisory Board</h4>
                            <p className="text-sm text-gray-400">Includes Clinical Psychologists, FDA Regulatory Experts, and veteran Funeral Directors to navigate the complex regulatory & emotional landscape.</p>
                        </div>
                        <div className="team-member p-6 rounded-2xl bg-white/5 border border-white/10">
                            <h4 className="text-lg font-bold text-white mb-2">Global Talent Strategy</h4>
                            <p className="text-sm text-gray-400">Leveraging top-tier 3D artists in Asia ($39/hr) and distributed engineering teams to maximize runway efficiency.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 9. FINANCIALS */}
            <section ref={financialsRef} className="relative py-24 px-6 bg-[#0a0a0a] overflow-hidden">

                <div className="relative z-10 max-w-5xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-sm font-bold tracking-[0.2em] text-orange-500 uppercase mb-4">Financials</h2>
                            <h3 className="font-serif text-4xl md:text-5xl text-white mb-8">Business Model</h3>
                            <div className="space-y-6">
                                <div className="financial-item flex gap-4">
                                    <div className="mt-1"><TrendingUp className="text-gray-500" /></div>
                                    <div>
                                        <h4 className="text-xl text-white font-medium mb-1">Subscription & Storage</h4>
                                        <p className="text-gray-400 text-xs">$15/month for cloud hosting & memory access.</p>
                                    </div>
                                </div>
                                <div className="financial-item flex gap-4">
                                    <div className="mt-1"><Target className="text-gray-500" /></div>
                                    <div>
                                        <h4 className="text-xl text-white font-medium mb-1">One-Time Processing</h4>
                                        <p className="text-gray-400 text-xs">$99 fee for Gaussian Splatting training.</p>
                                    </div>
                                </div>
                                <div className="financial-item flex gap-4">
                                    <div className="mt-1"><Users className="text-gray-500" /></div>
                                    <div>
                                        <h4 className="text-xl text-white font-medium mb-1">B2B2C Commissions</h4>
                                        <p className="text-gray-400 text-xs">15% revenue share to Funeral Home partners.</p>
                                    </div>
                                </div>
                                <div className="financial-item flex gap-4">
                                    <div className="mt-1"><Heart className="text-gray-500" /></div>
                                    <div>
                                        <h4 className="text-xl text-white font-medium mb-1">Insurance Reimbursement</h4>
                                        <p className="text-gray-400 text-xs">Eligible for CMS digital therapeutic codes (G0552).</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-[#121212] p-8 rounded-2xl border border-white/10 relative">
                            <div className="absolute top-0 right-0 p-4 opacity-10 font-black text-9xl"></div>
                            <div className="space-y-6 relative z-10">
                                <div className="flex justify-between items-end pb-4 border-b border-white/10">
                                    <span className="text-gray-400">Projected ARR (Year 2)</span>
                                    <span className="text-3xl font-mono text-white">$12.5M</span>
                                </div>
                                <div className="flex justify-between items-end pb-4 border-b border-white/10">
                                    <span className="text-gray-400">Gross Margin</span>
                                    <span className="text-3xl font-mono text-white">82%</span>
                                </div>
                                <div className="flex justify-between items-end pb-4 border-b border-white/10">
                                    <span className="text-gray-400">LTV / CAC</span>
                                    <span className="text-3xl font-mono text-green-400">4.2x</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 10. INVESTMENT (Use of Funds) */}
            <section className="py-32 px-6 border-t border-white/5 bg-[#0a0a0a] relative overflow-hidden">

                <div className="relative z-10 max-w-5xl mx-auto">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                        <div>
                            <div className="text-orange-500 font-bold tracking-widest text-xs mb-2">INVESTMENT</div>
                            <h3 className="font-serif text-5xl text-white">Investment Ask</h3>
                        </div>
                        <div className="text-left md:text-right">
                            <div className="text-gray-400 text-xs tracking-widest uppercase mb-1">SEEKING SEED ROUND</div>
                            <div className="text-4xl font-mono font-bold text-white">$2M — $4M</div>
                        </div>
                    </div>

                    {/* Main Card */}
                    <div className="bg-[#111] rounded-3xl p-8 md:p-12 border border-white/10 relative overflow-hidden">
                        <div className="flex items-center gap-3 mb-12">
                            <PieChart className="text-orange-500" size={24} />
                            <h4 className="text-xl font-bold text-white">Use of Funds</h4>
                        </div>

                        {/* Progress Bars */}
                        <div className="space-y-10 mb-16">
                            {[
                                { label: "R&D (Content Automation & RAG)", percent: 45, color: "bg-orange-500" },
                                { label: "Market & Channels (50 Funeral Homes)", percent: 25, color: "bg-blue-500" },
                                { label: "Clinical Validation (IRB Studies)", percent: 15, color: "bg-purple-500" },
                                { label: "Operations", percent: 15, color: "bg-gray-600" }
                            ].map((item, i) => (
                                <div key={i} className="fund-bar-group">
                                    <div className="flex justify-between text-sm mb-2 font-medium">
                                        <span className="text-white">{item.label}</span>
                                        <span className="text-gray-400">{item.percent}%</span>
                                    </div>
                                    <div className="h-4 bg-white/5 rounded-full overflow-hidden">
                                        <div
                                            className={`fund-bar h-full ${item.color} rounded-full`}
                                            style={{ width: '0%' }}
                                            data-width={`${item.percent}%`}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Footer Info */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-white/10">
                            <div>
                                <div className="text-xs font-bold text-white uppercase mb-2">BENCHMARKS</div>
                                <p className="text-sm text-gray-500">Comparable rounds: Allia ($2M), Cerula Care ($3.7M) in 2025.</p>
                            </div>
                            <div>
                                <div className="text-xs font-bold text-white uppercase mb-2">MILESTONE</div>
                                <p className="text-sm text-gray-500">Unlock Series A ($12M+) upon 10k users & clinical efficacy proof.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};
