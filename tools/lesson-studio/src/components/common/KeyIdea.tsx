import React from 'react';

export function KeyIdeaIcon() {
  return <svg data-key-idea-icon="true" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 18h6" /><path d="M10 22h4" /><path d="M12 2v1" />
    <path d="M12 7a5 5 0 1 0 0 10c1.5 0 2.5 1 3 2H9c.5-1 1.5-2 3-2a5 5 0 0 0 0-10z" />
    <path d="M4.93 4.93l.7.7" /><path d="M19.07 4.93l-.7.7" />
  </svg>;
}

export function KeyIdeaSvg({ width, height, lines, x = 0, y = 0 }: {
  width: number; height: number; lines: React.ReactNode[]; x?: number; y?: number;
}) {
  return <g data-key-idea="true" transform={`translate(${x}, ${y})`} fontFamily="Plus Jakarta Sans, system-ui, sans-serif">
    <rect width={width} height={height} rx="16" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="2" />
    <g transform="translate(32, 28)"><KeyIdeaIcon /></g>
    <text x="96" y="38" fill="#16a34a" fontSize="17" fontWeight="800" letterSpacing="0.22em">KEY IDEA</text>
    {lines.map((line, i) => <text key={i} x="96" y={68 + i * 28} fill="#14532d" fontSize="20.5" fontWeight="800">{line}</text>)}
  </g>;
}