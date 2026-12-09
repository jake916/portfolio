"use client";

import React from "react";

const TOOLKIT_ITEMS = [
  {
    name: "Next.js",
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <circle cx="12" cy="12" r="10" fill="#FFFFFF" />
        <path
          d="M16.5 18.2L9.6 9H8v6h1.5v-4.1l5.8 7.5c.4-.2.8-.4 1.2-.2z"
          fill="#0B0B0B"
        />
        <rect x="14.5" y="9" width="1.5" height="6" fill="#0B0B0B" />
      </svg>
    ),
  },
  {
    name: "React",
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <g stroke="#61DAFB" strokeWidth="1.3">
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.2"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.2"
            transform="rotate(120 12 12)"
          />
        </g>
      </svg>
    ),
  },
  {
    name: "TypeScript",
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
        <path
          d="M13.2 12h-2.4v7.2H9V12H6.6v-1.5h6.6V12zm2.2 6.8v-1.6c.5.3 1.2.5 1.9.5.8 0 1.2-.3 1.2-.8 0-.5-.4-.7-1.4-1.1-1.3-.5-2-.1.1-2-.9 0-1.6-.6-1.6-1.6 0-1.4 1.1-2.3 2.8-2.3.7 0 1.4.1 1.9.4v1.5c-.5-.3-1.1-.4-1.7-.4-.7 0-1.1.3-1.1.7 0 .4.4.7 1.3 1 1.4.5 2.1 1.1 2.1 2.3 0 1.5-1.1 2.4-2.9 2.4-.9 0-1.7-.2-2.2-.5z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: "Node.js",
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <path
          d="M12 2L20.5 6.9V17.1L12 22L3.5 17.1V6.9L12 2Z"
          fill="#539E43"
        />
        <path
          d="M14.2 15.6C13.1 15.6 12.4 15.1 12.1 14.3L13.3 13.6C13.5 14.1 13.8 14.4 14.3 14.4C14.9 14.4 15.2 14.1 15.2 13.4V8.5H16.6V13.4C16.6 14.9 15.7 15.6 14.2 15.6ZM8.8 15.5V8.5H10.2V15.5H8.8Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: "Supabase",
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <path
          d="M13.5 21.4c-.5.6-1.5.2-1.5-.6V13h7.8c.9 0 1.4 1 .8 1.7l-7.1 6.7z"
          fill="#249361"
        />
        <path
          d="M10.5 2.6c.5-.6 1.5-.2 1.5.6V11H4.2c-.9 0-1.4-1-.8-1.7l7.1-6.7z"
          fill="#3ECF8E"
        />
      </svg>
    ),
  },
  {
    name: "PostgreSQL",
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#336791" />
        <path
          d="M8.5 16.5V7.5h4.2c2 0 3.3 1.1 3.3 2.8 0 1.7-1.3 2.9-3.3 2.9h-2.3v3.3H8.5zm1.9-4.9h2.1c1 0 1.6-.5 1.6-1.3 0-.8-.6-1.3-1.6-1.3h-2.1v2.6z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <path
          d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.48 12 7 12z"
          fill="#38BDF8"
        />
      </svg>
    ),
  },
  {
    name: "Vercel",
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <path d="M12 4L22 20H2L12 4Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: "Framer",
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <path d="M5 3h14v6h-7L5 3z" fill="#FFFFFF" />
        <path d="M5 9h7l7 6H5V9z" fill="#A5B4FC" />
        <path d="M5 15h7v6l-7-6z" fill="#6366F1" />
      </svg>
    ),
  },
  {
    name: "WordPress",
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <circle cx="12" cy="12" r="9.5" stroke="#3858E9" strokeWidth="1.8" />
        <path
          d="M5.5 9.5L8.8 18l2.2-6.2L13.2 18l3.3-8.5m-9.8 0h3.2m4.2 0h3.2"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "Claude",
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <g stroke="#D97757" strokeWidth="2.1" strokeLinecap="round">
          <line x1="12" y1="3" x2="12" y2="21" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
          <line x1="18.4" y1="5.6" x2="5.6" y2="18.4" />
          <line x1="8.5" y1="3.7" x2="15.5" y2="20.3" />
          <line x1="20.3" y1="8.5" x2="3.7" y2="15.5" />
        </g>
      </svg>
    ),
  },
  {
    name: "VS Code",
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <path
          d="M17.5 2L7.2 11.4L3.2 8.3L2 9.1V14.9L3.2 15.7L7.2 12.6L17.5 22L22 20.1V3.9L17.5 2ZM17.5 16.5L10.9 12L17.5 7.5V16.5Z"
          fill="#2489CA"
        />
      </svg>
    ),
  },
  {
    name: "Figma",
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <path
          d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 1 1 0-6.5z"
          fill="#F24E1E"
        />
        <path
          d="M12 2h3.5a3.25 3.25 0 1 1 0 6.5H12V2z"
          fill="#FF7262"
        />
        <path
          d="M8.5 8.5h3.5V15H8.5a3.25 3.25 0 1 1 0-6.5z"
          fill="#A259FF"
        />
        <circle cx="15.25" cy="11.75" r="3.25" fill="#1ABCFE" />
        <path
          d="M8.5 15h3.5v3.25a3.25 3.25 0 1 1-3.5-3.25z"
          fill="#0ACF83"
        />
      </svg>
    ),
  },
  {
    name: "Photoshop",
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <rect
          x="2"
          y="2"
          width="20"
          height="20"
          rx="4"
          fill="#001E36"
          stroke="#31A8FF"
          strokeWidth="1.2"
        />
        <text
          x="12"
          y="15.5"
          textAnchor="middle"
          fill="#31A8FF"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          Ps
        </text>
      </svg>
    ),
  },
  {
    name: "Illustrator",
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <rect
          x="2"
          y="2"
          width="20"
          height="20"
          rx="4"
          fill="#330000"
          stroke="#FF9A00"
          strokeWidth="1.2"
        />
        <text
          x="12"
          y="15.5"
          textAnchor="middle"
          fill="#FF9A00"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          Ai
        </text>
      </svg>
    ),
  },
  {
    name: "Premiere Pro",
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <rect
          x="2"
          y="2"
          width="20"
          height="20"
          rx="4"
          fill="#00005B"
          stroke="#9999FF"
          strokeWidth="1.2"
        />
        <text
          x="12"
          y="15.5"
          textAnchor="middle"
          fill="#9999FF"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          Pr
        </text>
      </svg>
    ),
  },
];

export default function ToolkitMarquee() {
  const marqueeList = [...TOOLKIT_ITEMS, ...TOOLKIT_ITEMS];

  return (
    <div className="relative w-full overflow-hidden py-4">
      <style>{`
        @keyframes toolkitMarqueeScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .toolkit-marquee-track {
          display: flex;
          width: max-content;
          animation: toolkitMarqueeScroll 32s linear infinite;
        }
        .toolkit-marquee-track:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .toolkit-marquee-track {
            animation: none;
            flex-wrap: wrap;
            width: 100%;
          }
        }
      `}</style>

      {/* Left & Right Edge Fade Masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#0b0b0b] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#0b0b0b] to-transparent z-10" />

      <div className="toolkit-marquee-track gap-4 sm:gap-5">
        {marqueeList.map((tool, index) => (
          <div
            key={`${tool.name}-${index}`}
            className="inline-flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-[#141414] border border-[#242424] hover:border-[#3d3d3d] text-[#f0e9f0] transition-colors shrink-0 select-none"
          >
            <span className="flex items-center justify-center shrink-0">
              {tool.logo}
            </span>
            <span className="text-sm font-medium tracking-tight whitespace-nowrap">
              {tool.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

