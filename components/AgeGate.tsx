"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";

const KEY = "hippies-age-ok";

export function AgeGate() {
  const [ready, setReady] = useState(false);
  const [allowed, setAllowed] = useState(true);

  useEffect(() => {
    setAllowed(window.sessionStorage.getItem(KEY) === "yes");
    setReady(true);
  }, []);

  if (!ready || allowed) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/92 p-6 backdrop-blur-md">
      <div className="card w-full max-w-md p-8 text-center">
        <div className="mb-6 flex justify-center">
          <Logo size={72} />
        </div>
        <p className="eyebrow">Age check</p>
        <h2 className="font-display mt-4 text-3xl text-cream">Are you 21 or older?</h2>
        <p className="mt-3 text-sm text-sand">
          Hippies Vape and Smoke sells tobacco and vape products. You must be 21
          to enter this site.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            className="btn btn-primary flex-1"
            onClick={() => {
              window.sessionStorage.setItem(KEY, "yes");
              setAllowed(true);
            }}
          >
            Yes, I am 21+
          </button>
          <a href="https://www.google.com" className="btn btn-ghost flex-1">
            No
          </a>
        </div>
      </div>
    </div>
  );
}
