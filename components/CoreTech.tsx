import React, { useEffect, useRef, useState } from 'react';
import { Database, Brain, Network, Scan, Activity, Share2, Box } from 'lucide-react';
import gsap from 'gsap';

export const CoreTech: React.FC = () => {
    const [activeTab, setActiveTab] = useState<number>(0);
    const svgRef = useRef<SVGSVGElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Data for the visualization nodes
    const nodes = Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        x: Math.random() * 400 - 200,
        y: Math.random() * 400 - 200,
        r: Math.random() * 3 + 1
    }));

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Clear previous animations if needed or rely on state updates

            if (activeTab === 0) {
                // STATE 1: INGESTION - Chaotic rapid movement into center
                gsap.to(".tech-node", {
                    x: () => Math.random() * 100 - 50,
                    y: () => Math.random() * 100 - 50,
                    scale: 1,
                    opacity: 0.8,
                    duration: 1,
                    stagger: {
                        amount: 0.5,
                        from: "random"
                    },
                    ease: "power2.inOut",
                    overwrite: true
                });
                gsap.to(".tech-line", { opacity: 0, duration: 0.5 });
                gsap.to(".center-core", { scale: 1.5, opacity: 0.5, duration: 1, repeat: -1, yoyo: true });
            }
            else if (activeTab === 1) {
                // STATE 2: CLONING - Organized roughly spherical structure
                gsap.to(".tech-node", {
                    duration: 1.5,
                    x: (i) => Math.cos(i * 0.5) * 120,
                    y: (i) => Math.sin(i * 0.5) * 120,
                    scale: 1.2,
                    opacity: 1,
                    ease: "elastic.out(1, 0.5)",
                    overwrite: true
                });
                gsap.to(".tech-line", { opacity: 0.1, duration: 0.5 });
                gsap.to(".center-core", { scale: 1, opacity: 1, duration: 0.5 });
            }
            else if (activeTab === 2) {
                // STATE 3: RAG - Specific connections lighting up
                gsap.to(".tech-node", {
                    duration: 1,
                    x: (i) => nodes[i].x, // Back to original random spread
                    y: (i) => nodes[i].y,
                    scale: 1,
                    opacity: 0.4,
                    ease: "power2.out",
                    overwrite: true
                });
                // Highlight specific nodes and lines
                gsap.to(".tech-node:nth-child(3n)", {
                    opacity: 1,
                    scale: 1.5,
                    duration: 0.5,
                    overwrite: true
                });
                gsap.to(".tech-line", { opacity: 0.6, duration: 1, stagger: 0.02 });
                gsap.to(".center-core", { scale: 0.8, opacity: 0.8, duration: 0.5 });
            }
            else if (activeTab === 3) {
                // STATE 4: SPATIAL VR - Grid formation representing 3D space
                const cols = 8;
                const gap = 40;
                gsap.to(".tech-node", {
                    duration: 1.2,
                    x: (i) => (i % cols) * gap - (cols * gap) / 2 + 20,
                    y: (i) => Math.floor(i / cols) * gap - 100,
                    scale: 1,
                    opacity: 0.6,
                    ease: "back.out(1)",
                    overwrite: true,
                    stagger: 0.02
                });
                gsap.to(".tech-line", { opacity: 0.05, duration: 0.5 }); // Hide chaos lines
                gsap.to(".center-core", { scale: 0.5, opacity: 0.3, duration: 0.5 }); // Shrink core
            }

        }, svgRef);

        return () => ctx.revert();
    }, [activeTab]);

    const tabs = [
        {
            icon: Scan,
            title: "Multimodal Ingestion",
            desc: "Ingesting terabytes of unstructured inputs: chat logs, voice notes, emails. The raw fuel of memory.",
            color: "text-blue-400",
            bg: "bg-blue-500/10",
            border: "border-blue-500/20"
        },
        {
            icon: Activity,
            title: "Behavioral Cloning",
            desc: "Fine-tuning LLMs on linguistic patterns. It's not just what they said, but how they paused, joked, and felt.",
            color: "text-orange-400",
            bg: "bg-orange-500/10",
            border: "border-orange-500/20"
        },
        {
            icon: Share2,
            title: "RAG Architecture",
            desc: "A static knowledge graph anchors the AI's responses to reality. No hallucinations, only verified memories.",
            color: "text-purple-400",
            bg: "bg-purple-500/10",
            border: "border-purple-500/20"
        },
        {
            icon: Box,
            title: "Volumetric Spatial Memory",
            desc: "Using Gaussian Splatting to reconstruct physical spaces (living rooms, parks) from 2D photos for full VR immersion.",
            color: "text-emerald-400",
            bg: "bg-emerald-500/10",
            border: "border-emerald-500/20"
        }
    ];

    return (
        <section ref={containerRef} className="relative py-32 px-6 bg-[#0a0a0a] border-t border-white/5 overflow-hidden">
            <div className="absolute inset-0 z-0">
                <img src="/66.jpg" alt="Background" className="w-full h-full object-cover opacity-20" />
                <div className="absolute inset-0 bg-[#0a0a0a]/90"></div>
            </div>

            {/* Gradient Transitions */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#0a0a0a]/60 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0a0a0a]/60 to-transparent z-10 pointer-events-none"></div>

            <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">

                {/* Visual Side (Left/Top) */}
                <div className="relative w-full lg:w-1/2 aspect-square max-w-[500px] flex items-center justify-center">
                    {/* Background Glow */}
                    <div className={`absolute inset-0 blur-[100px] transition-colors duration-1000 ${activeTab === 0 ? 'bg-blue-900/30' :
                        activeTab === 1 ? 'bg-orange-900/30' : 'bg-purple-900/30'
                        }`}></div>

                    <div className="relative z-10 w-full h-full border border-white/5 rounded-full bg-black/40 backdrop-blur-sm shadow-2xl flex items-center justify-center overflow-hidden">
                        <svg ref={svgRef} viewBox="-250 -250 500 500" className="w-full h-full p-8">
                            <circle className="center-core blur-sm" cx="0" cy="0" r="20" fill="white" />

                            {/* Connecting Lines */}
                            {nodes.map((node, i) => (
                                <line
                                    key={`line-${i}`}
                                    className="tech-line"
                                    x1="0" y1="0"
                                    x2={node.x} y2={node.y}
                                    stroke="white"
                                    strokeWidth="0.5"
                                    opacity="0.1"
                                />
                            ))}

                            {/* Nodes */}
                            {nodes.map((node, i) => (
                                <circle
                                    key={`node-${i}`}
                                    className="tech-node"
                                    cx={node.x}
                                    cy={node.y}
                                    r={node.r}
                                    fill="white"
                                />
                            ))}
                        </svg>

                        {/* Overlay Text representing "Processing" */}
                        <div className="absolute bottom-8 text-xs font-mono text-white/50 animate-pulse">
                            {activeTab === 0 && "INGESTING STREAM..."}
                            {activeTab === 1 && "NEURAL ALIGNMENT..."}
                            {activeTab === 2 && "VERIFYING LINKS..."}
                        </div>
                    </div>
                </div>

                {/* Content Side (Right/Bottom) */}
                <div className="w-full lg:w-1/2 space-y-4">
                    <div className="mb-12">
                        <h2 className="text-sm font-bold tracking-[0.2em] text-orange-500 uppercase mb-4">The Engine</h2>
                        <h3 className="font-serif text-4xl md:text-5xl text-white mb-6">
                            Core technologies
                        </h3>
                        <p className="text-gray-400">
                            Hover over the modules to interact with the core engine visualization.
                        </p>
                    </div>

                    <div className="space-y-4">
                        {tabs.map((tab, index) => (
                            <div
                                key={index}
                                onMouseEnter={() => setActiveTab(index)}
                                className={`p-6 rounded-xl border transition-all duration-300 cursor-none sm:cursor-pointer group relative overflow-hidden ${activeTab === index
                                    ? `bg-[#1a1a1a] ${tab.border}`
                                    : 'bg-transparent border-white/5 hover:bg-white/5'
                                    }`}
                            >
                                <div className="flex items-start gap-6 relative z-10">
                                    <div className={`w-12 h-12 rounded-lg ${tab.bg} ${tab.color} flex items-center justify-center shrink-0`}>
                                        <tab.icon size={24} />
                                    </div>
                                    <div>
                                        <h4 className={`text-xl font-medium mb-2 ${activeTab === index ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                                            {tab.title}
                                        </h4>
                                        <p className={`text-sm leading-relaxed transition-opacity duration-300 ${activeTab === index ? 'text-gray-300 opacity-100' : 'text-gray-500 opacity-60'}`}>
                                            {tab.desc}
                                        </p>
                                    </div>
                                </div>

                                {/* Active Indicator Bar */}
                                {activeTab === index && (
                                    <div className={`absolute left-0 top-0 bottom-0 w-1 ${tab.color.replace('text', 'bg')}`} />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};
