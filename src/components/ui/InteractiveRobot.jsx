import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const InteractiveRobot = () => {
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / 20;
      const y = (e.clientY - rect.top - rect.height / 2) / 20;
      
      setMousePos({ x, y });
    };

    const resetPosition = () => {
      setMousePos({ x: 0, y: 0 });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', resetPosition);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', resetPosition);
    };
  }, []);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex-1 flex items-center justify-center"
    >
      <motion.svg
        width="280"
        height="380"
        viewBox="0 0 280 380"
        fill="none"
        animate={{ x: mousePos.x, y: mousePos.y }}
        transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.5 }}
        className="drop-shadow-[0_20px_50px_rgba(255,106,0,0.15)]"
      >
        {/* Head/Body Container */}
        <g>
          {/* Main Body - Rounded Rectangle */}
          <defs>
            <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1a1a2e" />
              <stop offset="50%" stopColor="#16213e" />
              <stop offset="100%" stopColor="#0f3460" />
            </linearGradient>
            <linearGradient id="glowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff6a00" />
              <stop offset="100%" stopColor="#ff9a3c" />
            </linearGradient>
          </defs>

          {/* Head */}
          <rect
            x="60"
            y="30"
            width="160"
            height="140"
            rx="28"
            fill="url(#bodyGradient)"
            stroke="url(#glowGradient)"
            strokeWidth="2"
            opacity="0.9"
          />

          {/* Glowing border effect */}
          <rect
            x="60"
            y="30"
            width="160"
            height="140"
            rx="28"
            fill="none"
            stroke="url(#glowGradient)"
            strokeWidth="1"
            opacity="0.2"
            filter="blur(8)"
          />

          {/* Left Eye */}
          <circle cx="95" cy="75" r="18" fill="#0a0a0a" stroke="url(#glowGradient)" strokeWidth="1.5" />
          <circle cx="95" cy="75" r="12" fill="#ff6a00" opacity="0.8" />
          <circle cx="93" cy="73" r="5" fill="#ffb366" opacity="0.9" />

          {/* Right Eye */}
          <circle cx="185" cy="75" r="18" fill="#0a0a0a" stroke="url(#glowGradient)" strokeWidth="1.5" />
          <circle cx="185" cy="75" r="12" fill="#ff6a00" opacity="0.8" />
          <circle cx="187" cy="73" r="5" fill="#ffb366" opacity="0.9" />

          {/* Display Screen */}
          <rect
            x="75"
            y="110"
            width="130"
            height="45"
            rx="8"
            fill="#0a1428"
            stroke="url(#glowGradient)"
            strokeWidth="1.5"
            opacity="0.7"
          />

          {/* Display lines/animation */}
          <line x1="85" y1="120" x2="195" y2="120" stroke="url(#glowGradient)" strokeWidth="1" opacity="0.5" />
          <line x1="85" y1="130" x2="180" y2="130" stroke="url(#glowGradient)" strokeWidth="1" opacity="0.4" />
          <line x1="85" y1="140" x2="190" y2="140" stroke="url(#glowGradient)" strokeWidth="1" opacity="0.5" />
          <line x1="85" y1="150" x2="170" y2="150" stroke="url(#glowGradient)" strokeWidth="1" opacity="0.4" />

          {/* Body */}
          <rect
            x="55"
            y="185"
            width="170"
            height="130"
            rx="24"
            fill="url(#bodyGradient)"
            stroke="url(#glowGradient)"
            strokeWidth="2"
            opacity="0.85"
          />

          {/* Chest Panel */}
          <rect
            x="80"
            y="210"
            width="120"
            height="80"
            rx="12"
            fill="#0f3460"
            stroke="url(#glowGradient)"
            strokeWidth="1.5"
            opacity="0.6"
          />

          {/* Chest Lights */}
          <circle cx="105" cy="235" r="6" fill="#ff6a00" opacity="0.9" />
          <circle cx="105" cy="235" r="8" fill="#ff6a00" opacity="0.3" filter="blur(2)" />

          <circle cx="140" cy="235" r="6" fill="#00d4ff" opacity="0.9" />
          <circle cx="140" cy="235" r="8" fill="#00d4ff" opacity="0.3" filter="blur(2)" />

          <circle cx="175" cy="235" r="6" fill="#ff6a00" opacity="0.9" />
          <circle cx="175" cy="235" r="8" fill="#ff6a00" opacity="0.3" filter="blur(2)" />

          {/* Bottom lights */}
          <circle cx="105" cy="270" r="5" fill="#00d4ff" opacity="0.7" />
          <circle cx="140" cy="270" r="5" fill="#ff6a00" opacity="0.7" />
          <circle cx="175" cy="270" r="5" fill="#00d4ff" opacity="0.7" />

          {/* Left Arm */}
          <g>
            <rect x="30" y="220" width="35" height="50" rx="17.5" fill="url(#bodyGradient)" stroke="url(#glowGradient)" strokeWidth="1.5" opacity="0.8" />
            <circle cx="47.5" cy="235" r="8" fill="#ff6a00" opacity="0.6" />
          </g>

          {/* Right Arm */}
          <g>
            <rect x="215" y="220" width="35" height="50" rx="17.5" fill="url(#bodyGradient)" stroke="url(#glowGradient)" strokeWidth="1.5" opacity="0.8" />
            <circle cx="232.5" cy="235" r="8" fill="#ff6a00" opacity="0.6" />
          </g>

          {/* Left Leg */}
          <g>
            <rect x="80" y="320" width="30" height="45" rx="15" fill="url(#bodyGradient)" stroke="url(#glowGradient)" strokeWidth="1.5" opacity="0.8" />
            <rect x="75" y="360" width="40" height="15" rx="7.5" fill="url(#bodyGradient)" stroke="url(#glowGradient)" strokeWidth="1.5" opacity="0.7" />
          </g>

          {/* Right Leg */}
          <g>
            <rect x="170" y="320" width="30" height="45" rx="15" fill="url(#bodyGradient)" stroke="url(#glowGradient)" strokeWidth="1.5" opacity="0.8" />
            <rect x="165" y="360" width="40" height="15" rx="7.5" fill="url(#bodyGradient)" stroke="url(#glowGradient)" strokeWidth="1.5" opacity="0.7" />
          </g>

          {/* Glow Effect */}
          <circle cx="140" cy="190" r="100" fill="url(#glowGradient)" opacity="0.05" filter="blur(30)" />
        </g>

        {/* Animated Pulse */}
        <defs>
          <style>
            {`
              @keyframes pulse-glow {
                0%, 100% { opacity: 0.3; }
                50% { opacity: 0.6; }
              }
              .pulse-element {
                animation: pulse-glow 2s ease-in-out infinite;
              }
            `}
          </style>
        </defs>
      </motion.svg>
    </motion.div>
  );
};

export default InteractiveRobot;