"use client"; // якщо використовуєш Next.js App Router

import { useEffect, useState } from "react";

export default function Snowfall({ count = 35 }) {
  const [flakes, setFlakes] = useState([]);

  useEffect(() => {
    const generatedFlakes = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      animationDuration: `${Math.random() * 5 + 6}s`, // швидкість падіння 6–11 сек
      animationDelay: `${Math.random() * 5}s`,
      fontSize: `${Math.random() * 10 + 10}px`, // розмір 10–20px
      opacity: Math.random() * 0.5 + 0.3, // прозорість
    }));
    setFlakes(generatedFlakes);
  }, [count]);

  if (flakes.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      aria-hidden="true"
    >
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="animate-snowfall fixed top-[-20px] select-none text-white drop-shadow-[0_0_2px_rgba(255,255,255,0.8)]"
          style={{
            left: flake.left,
            fontSize: flake.fontSize,
            opacity: flake.opacity,
            animationDuration: flake.animationDuration,
            animationDelay: flake.animationDelay,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}