import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`relative w-12 h-12 flex items-center justify-center ${className}`}>
      <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Dotted Pet Silhouette (Abstract Dog/Cat shape) */}
        <path 
          d="M20,60 Q20,40 35,35 T55,30 T70,45" 
          stroke="url(#gradient)" 
          strokeWidth="3" 
          strokeLinecap="round" 
          strokeDasharray="4 6"
          className="animate-pulse"
          style={{ animationDuration: '3s' }}
        />
        <path 
            d="M20,60 Q15,75 30,80 L55,80 Q65,75 70,60"
             stroke="url(#gradient)" 
            strokeWidth="3" 
            strokeLinecap="round" 
            strokeDasharray="4 6"
        />
        <circle cx="25" cy="45" r="2" fill="white" fillOpacity="0.8" />
        
        {/* Solid Heart */}
        <path 
          d="M75 35 C75 30, 80 25, 85 25 C90 25, 95 30, 95 35 C95 45, 75 55, 75 55 C75 55, 55 45, 55 35 C55 30, 60 25, 65 25 C70 25, 75 30, 75 35 Z" 
          fill="#ef4444" 
          className="drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]"
        />
        
        <defs>
          <linearGradient id="gradient" x1="0" y1="0" x2="100" y2="100">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};