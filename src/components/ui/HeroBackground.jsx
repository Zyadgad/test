import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const HeroBackground = () => {
  const containerRef = useRef(null);
  const glowsRef = useRef([
    { x: 20, y: 30, size: 400, opacity: 0.15, offsetX: 0, offsetY: 0 },
    { x: 80, y: 70, size: 300, opacity: 0.1, offsetX: 0, offsetY: 0 },
    { x: 50, y: 50, size: 350, opacity: 0.12, offsetX: 0, offsetY: 0 },
  ]);
  const lastUpdateRef = useRef(0);

  useEffect(() => {
    let rafId = null;
    let lastMousePos = { x: 0, y: 0 };

    const handleMouseMove = (event) => {
      lastMousePos = { x: event.clientX, y: event.clientY };
      
      const now = Date.now();
      if (now - lastUpdateRef.current < 16) return; // ~60fps throttle
      lastUpdateRef.current = now;

      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const x = (lastMousePos.x - rect.left) / rect.width;
      const y = (lastMousePos.y - rect.top) / rect.height;

      // Parallax effect - different speeds for different glows
      glowsRef.current[0].offsetX = (x - 0.5) * 50;
      glowsRef.current[0].offsetY = (y - 0.5) * 50;

      glowsRef.current[1].offsetX = (x - 0.5) * 35;
      glowsRef.current[1].offsetY = (y - 0.5) * 35;

      glowsRef.current[2].offsetX = (x - 0.5) * 60;
      glowsRef.current[2].offsetY = (y - 0.5) * 60;

      // Update SVG elements
      glowsRef.current.forEach((glow, index) => {
        const element = containerRef.current?.querySelector(`[data-glow="${index}"]`);
        if (element) {
          element.style.transform = `translate(${glow.offsetX}px, ${glow.offsetY}px)`;
        }
      });
    };

    const resetPosition = () => {
      glowsRef.current.forEach((glow) => {
        glow.offsetX = 0;
        glow.offsetY = 0;
      });

      glowsRef.current.forEach((glow, index) => {
        const element = containerRef.current?.querySelector(`[data-glow="${index}"]`);
        if (element) {
          element.style.transform = 'translate(0px, 0px)';
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', resetPosition);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', resetPosition);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden"
      style={{ pointerEvents: 'none' }}
    >
      {/* Dark gradient base */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0f0f0f] to-[#050505]" />

      {/* SVG Glows - Interactive */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="orangeGlow1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff6a00" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#ff6a00" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="orangeGlow2" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff6a00" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#ff6a00" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="orangeGlow3" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff6a00" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#ff6a00" stopOpacity="0" />
          </radialGradient>

          <filter id="blur1">
            <feGaussianBlur in="SourceGraphic" stdDeviation="50" />
          </filter>
          <filter id="blur2">
            <feGaussianBlur in="SourceGraphic" stdDeviation="40" />
          </filter>
          <filter id="blur3">
            <feGaussianBlur in="SourceGraphic" stdDeviation="60" />
          </filter>
        </defs>

        {/* Main Glow Circle 1 - moves fast */}
        <g data-glow="0" style={{ transition: 'transform 0.15s ease-out', willChange: 'transform' }}>
          <circle cx="200" cy="300" r="400" fill="url(#orangeGlow1)" filter="url(#blur1)" />
        </g>

        {/* Main Glow Circle 2 - moves medium */}
        <g data-glow="1" style={{ transition: 'transform 0.15s ease-out', willChange: 'transform' }}>
          <circle cx="800" cy="700" r="300" fill="url(#orangeGlow2)" filter="url(#blur2)" />
        </g>

        {/* Main Glow Circle 3 - moves very fast */}
        <g data-glow="2" style={{ transition: 'transform 0.15s ease-out', willChange: 'transform' }}>
          <circle cx="500" cy="500" r="350" fill="url(#orangeGlow3)" filter="url(#blur3)" />
        </g>

        {/* Additional subtle glows for depth */}
        <circle cx="100" cy="100" r="200" fill="url(#orangeGlow2)" filter="url(#blur2)" opacity="0.3" />
        <circle cx="900" cy="200" r="250" fill="url(#orangeGlow1)" filter="url(#blur1)" opacity="0.25" />
      </svg>

      {/* Ambient floating particles - Reduced for better performance */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-orange-400/25 rounded-full animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-orange-400/20 rounded-full animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }} />
      </div>

      {/* Top gradient overlay - for text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />
    </div>
  );
};

export default HeroBackground;