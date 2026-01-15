import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="face1" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#7c3aed" /> {/* Violet 600 */}
        <stop offset="100%" stopColor="#4c1d95" /> {/* Violet 900 */}
      </linearGradient>
      <linearGradient id="face2" x1="100" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#fbbf24" /> {/* Amber 400 (Gold) */}
        <stop offset="100%" stopColor="#b45309" /> {/* Amber 700 */}
      </linearGradient>
      <linearGradient id="face3" x1="50" y1="0" x2="50" y2="100" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#ede9fe" /> {/* Violet 100 */}
        <stop offset="100%" stopColor="#8b5cf6" /> {/* Violet 500 */}
      </linearGradient>
      <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3" result="blur"/>
        <feComposite in="SourceGraphic" in2="blur" operator="over"/>
      </filter>
    </defs>
    
    {/* 3D Composition: Abstract 'A' and 'T' Construction */}
    <g filter="url(#shadow)">
      {/* Left Pillar (The 'A' backbone) */}
      <path 
        d="M25 85 L45 20 L65 20 L45 85 Z" 
        fill="url(#face1)" 
      />
      
      {/* Top Bar (The 'T' bar / Top of 'A') */}
      <path 
        d="M15 20 L85 20 L75 35 L25 35 Z" 
        fill="url(#face2)" 
      />
      
      {/* Right Pillar / Cross (Completing the structure) */}
      <path 
        d="M60 35 L70 35 L70 85 L50 85 L50 60 L40 60 L38 65" 
        fill="url(#face1)"
        opacity="0.9"
      />
      
      {/* Highlight Facet for 3D effect */}
      <path 
        d="M45 20 L65 20 L55 35 L35 35 Z" 
        fill="url(#face3)"
        opacity="0.7"
      />
    </g>
  </svg>
);