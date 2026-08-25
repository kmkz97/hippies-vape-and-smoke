"use client";

import { useId } from "react";

type SmokeFieldProps = {
  tone?: "hero" | "band" | "page";
  className?: string;
};

export function SmokeField({ tone = "hero", className = "" }: SmokeFieldProps) {
  const id = useId().replace(/:/g, "");
  const grad = `wisp-grad-${id}`;
  const blur = `wisp-blur-${id}`;

  return (
    <div className={`smoke-field smoke-field-${tone} ${className}`} aria-hidden="true">
      <span className="smoke smoke-lime" />
      <span className="smoke smoke-mango" />
      <span className="smoke smoke-pink" />
      <span className="smoke smoke-violet" />
      <svg className="smoke-wisp" viewBox="0 0 600 360" fill="none">
        <defs>
          <linearGradient id={grad} x1="0" y1="180" x2="600" y2="180">
            <stop offset="0%" stopColor="#c6f04d" stopOpacity="0" />
            <stop offset="22%" stopColor="#c6f04d" stopOpacity="0.45" />
            <stop offset="48%" stopColor="#ff6b9a" stopOpacity="0.4" />
            <stop offset="78%" stopColor="#a855f7" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
          </linearGradient>
          <filter id={blur} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>
        <path
          filter={`url(#${blur})`}
          stroke={`url(#${grad})`}
          strokeWidth="42"
          strokeLinecap="round"
          d="M20 250C90 210 120 140 200 150C290 162 300 250 390 230C470 212 500 120 580 110"
        />
        <path
          filter={`url(#${blur})`}
          stroke={`url(#${grad})`}
          strokeWidth="28"
          strokeLinecap="round"
          opacity="0.7"
          d="M40 290C130 270 180 200 270 210C360 220 390 300 490 270"
        />
      </svg>
    </div>
  );
}
