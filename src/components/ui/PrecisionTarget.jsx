import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const PrecisionTarget = () => {
  const svgRef = useRef(null);

  // Animation for rotating rings
  const ringVariants = (duration, delay = 0) => ({
    animate: {
      rotate: [0, 360],
    },
    transition: {
      duration,
      repeat: Infinity,
      ease: 'linear',
      delay,
    },
  });

  const reverseRingVariants = (duration, delay = 0) => ({
    animate: {
      rotate: [0, -360],
    },
    transition: {
      duration,
      repeat: Infinity,
      ease: 'linear',
      delay,
    },
  });

  // Compass needle animation
  const needleVariants = {
    animate: {
      rotate: [-5, 5, -5],
    },
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  };

  // Pulse animation for center
  const pulseVariants = {
    animate: {
      scale: [1, 1.15, 1],
      opacity: [1, 0.8, 1],
    },
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  };

  // Glow animation
  const glowVariants = {
    animate: {
      r: [45, 55, 45],
      opacity: [0.3, 0.1, 0.3],
    },
    transition: {
      duration: 2.5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  };

  return (
    <div className="flex-1 flex items-center justify-center min-h-full w-full">
      <div className="w-full max-w-md aspect-square relative">
        <svg
          ref={svgRef}
          viewBox="0 0 300 300"
          className="w-full h-full"
          style={{
            filter: 'drop-shadow(0 0 30px rgba(255, 106, 0, 0.2)) drop-shadow(0 0 15px rgba(0, 212, 255, 0.1))',
          }}
        >
          {/* Gradients */}
          <defs>
            {/* Primary Ember Gradient */}
            <linearGradient
              id="emberGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#FF6A00" stopOpacity="1" />
              <stop offset="100%" stopColor="#FF7B00" stopOpacity="0.8" />
            </linearGradient>

            {/* Cyan Accent Gradient */}
            <linearGradient
              id="cyanGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#00d4ff" stopOpacity="1" />
              <stop offset="100%" stopColor="#0088ff" stopOpacity="0.8" />
            </linearGradient>

            {/* Combined Gradient */}
            <linearGradient
              id="combinedGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#FF6A00" stopOpacity="1" />
              <stop offset="50%" stopColor="#FF6A00" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#00d4ff" stopOpacity="0.6" />
            </linearGradient>

            {/* Glow Filter */}
            <filter id="targetGlow">
              <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Strong Glow Filter */}
            <filter id="strongGlow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background Circle */}
          <circle cx="150" cy="150" r="145" fill="rgba(15, 15, 15, 0.3)" stroke="url(#emberGradient)" strokeWidth="0.5" opacity="0.3" />

          {/* Outer rotating ring with compass directions */}
          <motion.g
            variants={ringVariants(25)}
            animate="animate"
            filter="url(#targetGlow)"
          >
            {/* Outer dashed circle */}
            <circle
              cx="150"
              cy="150"
              r="130"
              fill="none"
              stroke="url(#cyanGradient)"
              strokeWidth="1.5"
              strokeDasharray="5,5"
              opacity="0.6"
            />

            {/* Compass direction markers - N, S, E, W */}
            {[0, 90, 180, 270].map((angle) => {
              const rad = (angle * Math.PI) / 180;
              const x1 = 150 + Math.cos(rad) * 130;
              const y1 = 150 + Math.sin(rad) * 130;
              const x2 = 150 + Math.cos(rad) * 140;
              const y2 = 150 + Math.sin(rad) * 140;
              const label = ['N', 'E', 'S', 'W'][angle / 90];

              return (
                <g key={`compass-${angle}`}>
                  {/* Marker line */}
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="url(#emberGradient)"
                    strokeWidth="1.5"
                    opacity="0.7"
                  />
                  {/* Label */}
                  <text
                    x={150 + Math.cos(rad) * 150}
                    y={150 + Math.sin(rad) * 150 + 4}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="bold"
                    fill="url(#emberGradient)"
                    opacity="0.8"
                  >
                    {label}
                  </text>
                </g>
              );
            })}
          </motion.g>

          {/* Second rotating ring (opposite direction) */}
          <motion.g
            variants={reverseRingVariants(35, 0.5)}
            animate="animate"
            filter="url(#targetGlow)"
          >
            <circle
              cx="150"
              cy="150"
              r="110"
              fill="none"
              stroke="url(#emberGradient)"
              strokeWidth="1"
              strokeDasharray="8,4"
              opacity="0.5"
            />
          </motion.g>

          {/* Target rings - concentric circles */}
          <circle
            cx="150"
            cy="150"
            r="95"
            fill="none"
            stroke="url(#cyanGradient)"
            strokeWidth="1"
            opacity="0.4"
          />
          <circle
            cx="150"
            cy="150"
            r="75"
            fill="none"
            stroke="url(#emberGradient)"
            strokeWidth="1"
            opacity="0.5"
          />
          <circle
            cx="150"
            cy="150"
            r="55"
            fill="none"
            stroke="url(#cyanGradient)"
            strokeWidth="1.5"
            opacity="0.6"
          />

          {/* Compass needle - animated */}
          <motion.g
            variants={needleVariants}
            animate="animate"
            transformOrigin="150 150"
            filter="url(#strongGlow)"
          >
            {/* Needle shaft */}
            <path
              d="M 150 80 L 150 150"
              stroke="url(#emberGradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.9"
            />
            {/* Needle head */}
            <polygon
              points="150,70 145,85 150,82 155,85"
              fill="url(#emberGradient)"
              opacity="0.9"
            />
          </motion.g>

          {/* Secondary needle (for compass effect) */}
          <motion.g
            variants={{
              animate: {
                rotate: [-2, 2, -2],
              },
              transition: {
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.1,
              },
            }}
            animate="animate"
            transformOrigin="150 150"
            filter="url(#targetGlow)"
          >
            {/* Secondary needle (pointing SE) */}
            <path
              d="M 150 150 L 195 195"
              stroke="url(#cyanGradient)"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.5"
            />
            <circle cx="195" cy="195" r="2" fill="url(#cyanGradient)" opacity="0.7" />
          </motion.g>

          {/* Animated glow rings around center */}
          <motion.circle
            cx="150"
            cy="150"
            variants={glowVariants}
            animate="animate"
            fill="none"
            stroke="url(#emberGradient)"
            strokeWidth="0.5"
            opacity="0.3"
          />

          {/* Inner target bulls-eye */}
          <circle
            cx="150"
            cy="150"
            r="35"
            fill="rgba(255, 106, 0, 0.08)"
            stroke="url(#emberGradient)"
            strokeWidth="1.5"
            opacity="0.7"
            filter="url(#targetGlow)"
          />

          {/* Center circle - main target */}
          <motion.circle
            cx="150"
            cy="150"
            r="18"
            fill="url(#combinedGradient)"
            filter="url(#strongGlow)"
            variants={pulseVariants}
            animate="animate"
            opacity="0.9"
          />

          {/* Center point highlight */}
          <motion.circle
            cx="150"
            cy="150"
            r="8"
            fill="url(#cyanGradient)"
            opacity="0.8"
            animate={{
              r: [8, 12, 8],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Static center dot */}
          <circle cx="150" cy="150" r="3" fill="white" opacity="0.9" filter="url(#strongGlow)" />

          {/* Crosshair lines */}
          <g stroke="url(#emberGradient)" strokeWidth="1" opacity="0.6">
            <line x1="150" y1="40" x2="150" y2="70" />
            <line x1="150" y1="230" x2="150" y2="260" />
            <line x1="40" y1="150" x2="70" y2="150" />
            <line x1="230" y1="150" x2="260" y2="150" />
          </g>

          {/* Diagonal crosshair accents */}
          <g stroke="url(#cyanGradient)" strokeWidth="0.5" opacity="0.4">
            <line x1="60" y1="60" x2="80" y2="80" />
            <line x1="220" y1="220" x2="240" y2="240" />
            <line x1="240" y1="60" x2="220" y2="80" />
            <line x1="80" y1="220" x2="60" y2="240" />
          </g>

          {/* Data points around target */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, idx) => {
            const rad = (angle * Math.PI) / 180;
            const distance = 100;
            const x = 150 + Math.cos(rad) * distance;
            const y = 150 + Math.sin(rad) * distance;

            return (
              <motion.g
                key={`data-${angle}`}
                animate={{
                  opacity: [0.4, 0.8, 0.4],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: (idx * 0.25) % 2,
                }}
              >
                <circle
                  cx={x}
                  cy={y}
                  r="2"
                  fill={idx % 2 === 0 ? 'url(#emberGradient)' : 'url(#cyanGradient)'}
                />
                <circle
                  cx={x}
                  cy={y}
                  r="5"
                  fill="none"
                  stroke={idx % 2 === 0 ? 'url(#emberGradient)' : 'url(#cyanGradient)'}
                  strokeWidth="0.5"
                />
              </motion.g>
            );
          })}
        </svg>

        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-ember/40 rounded-tl-xl pointer-events-none" />
        <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-cyan-400/30 rounded-tr-xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-cyan-400/30 rounded-bl-xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-ember/40 rounded-br-xl pointer-events-none" />
      </div>
    </div>
  );
};

export default PrecisionTarget;