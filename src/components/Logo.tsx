import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  lightText?: boolean;
}

export default function Logo({
  className = '',
  size = 'md',
  showText = true,
  lightText = false,
}: LogoProps) {
  // Dimensions based on size preset
  const dimensions = {
    sm: { svg: 'h-8 w-8', text: 'text-lg' },
    md: { svg: 'h-10 w-10', text: 'text-xl' },
    lg: { svg: 'h-14 w-14', text: 'text-2xl' },
    xl: { svg: 'h-24 w-24', text: 'text-4xl' },
  }[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`} id="logo-container">
      {/* Homemade Degree Logo SVG */}
      <svg
        className={`shrink-0 ${dimensions.svg}`}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Homemade Degree Logo"
        id="logo-svg"
      >
        {/* Rounded Hexagon Background (Teal) */}
        <path
          d="M50 4.5
             C52.5 4.5, 78.5 19.5, 83.5 22.4
             C88.5 25.3, 91.5 50.5, 91.5 56.3
             C91.5 62.1, 78.5 86.5, 73.5 89.4
             C68.5 92.3, 31.5 92.3, 26.5 89.4
             C21.5 86.5, 8.5 62.1, 8.5 56.3
             C8.5 50.5, 11.5 25.3, 16.5 22.4
             C21.5 19.5, 47.5 4.5, 50 4.5 Z"
          fill="#1c7a8c"
        />

        {/* Stylized White "H" */}
        {/* Left pillar with downward-left arrow, crossbar, and right pillar with angular bottom cut */}
        <path
          d="M40 31 H51.5 V41.5 H51.8 C51.8 35, 51.8 31, 57 31 H68.5 V77 L57.2 64 V50 H45 V56 L45 52 L36.7 44.5 L36.5 44 H45 V31 H40 Z"
          fill="none"
        />
        {/* Let's draw an exact path representing the H image shape: */}
        {/* 
          Left Arrow Pillar is on the left.
          Left side goes down, has an arrow pointing bottom-left around y=40 to 60.
          Let's craft the exact paths for the H:
        */}
        <g id="logo-h-letter">
          {/* Right vertical pillar */}
          <path
            d="M57 35 H67 V77 L57 65 V35 Z"
            fill="white"
          />
          {/* Left Arrow-leg pillar */}
          {/* Arrow pointing southwest, horizontal stem at top */}
          <path
            d="M40 31.5 H51 V51.5 H36.5 L45 61.5 L45 51.5 H40 V31.5 Z"
            fill="white"
          />
          {/* The cross-connector */}
          <rect x="49" y="42" width="10" height="9" fill="white" />
        </g>

        {/* The Black crawling Ant */}
        {/* Placed at the cross-bar center (around 50, 46.5) */}
        <g id="logo-ant" fill="#111827">
          {/* Ant Gaster (Back abdomen) - tilted upwards slightly */}
          <ellipse cx="60" cy="46" rx="5" ry="3" transform="rotate(-15 60 46)" />
          {/* Petiole (Middle nodes) */}
          <circle cx="53" cy="48" r="1" />
          <circle cx="51.5" cy="48.5" r="0.8" />
          {/* Ant Mesosoma (Thorax - middle) */}
          <ellipse cx="48" cy="50" rx="3.5" ry="2" transform="rotate(-10 48 50)" />
          {/* Ant Head */}
          <circle cx="43" cy="52" r="2.2" />
          {/* Antennae */}
          <path d="M41.5 52.5 C40 53, 38 52, 36.5 50" stroke="#111827" strokeWidth="0.6" strokeLinecap="round" fill="none" />
          <path d="M42 51.5 C40.5 51, 39 49, 38.5 47" stroke="#111827" strokeWidth="0.6" strokeLinecap="round" fill="none" />
          
          {/* Forelegs */}
          <path d="M48 50 C47 53, 44 56, 42 57" stroke="#111827" strokeWidth="0.6" strokeLinecap="round" fill="none" />
          <path d="M47.5 49.5 C47 47, 45 45, 43 44" stroke="#111827" strokeWidth="0.6" strokeLinecap="round" fill="none" />
          {/* Midlegs */}
          <path d="M49 50 C49.5 53, 50.5 56, 51.5 57.5" stroke="#111827" strokeWidth="0.6" strokeLinecap="round" fill="none" />
          <path d="M49 49 C48.5 46, 48 44, 47.5 43" stroke="#111827" strokeWidth="0.6" strokeLinecap="round" fill="none" />
          {/* Hindlegs */}
          <path d="M51.5 48.5 C52.5 51.5, 54.5 54, 56.5 55.5" stroke="#111827" strokeWidth="0.6" strokeLinecap="round" fill="none" />
          <path d="M52 48 C53 45, 55 43, 56.5 42" stroke="#111827" strokeWidth="0.6" strokeLinecap="round" fill="none" />
        </g>
      </svg>

      {/* Brand Text */}
      {showText && (
        <div className="flex flex-col select-none leading-none">
          <span
            className={`font-sans tracking-tight font-extrabold uppercase ${
              lightText ? 'text-white' : 'text-slate-900 dark:text-white'
            } ${dimensions.text}`}
          >
            Homemade
          </span>
          <span
            className="font-mono text-[10px] tracking-widest font-semibold uppercase text-[#1c7a8c] mt-0.5"
          >
            Degree
          </span>
        </div>
      )}
    </div>
  );
}
