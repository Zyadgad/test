import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const GlowingPoint = ({ cx, cy, index, totalPoints }) => {
  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: index * 0.05 }}
    >
      {/* Outer glow */}
      <circle
        cx={cx}
        cy={cy}
        r="4"
        fill="none"
        stroke="url(#glowGradient)"
        strokeWidth="2"
        opacity="0.4"
      />
      {/* Middle ring */}
      <motion.circle
        cx={cx}
        cy={cy}
        r="6"
        fill="none"
        stroke="url(#glowGradient)"
        strokeWidth="1.5"
        opacity="0.2"
        animate={{
          r: [6, 10, 6],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: index * 0.15,
        }}
      />
      {/* Core point */}
      <circle
        cx={cx}
        cy={cy}
        r="2.5"
        fill="url(#glowGradient)"
      />
    </motion.g>
  );
};

const FloatingIcon = ({ pathData, label, progress, offset }) => {
  const x = 100 + progress * 700;
  const y = 350 - progress * 200;

  return (
    <motion.g
      key={`${label}-${offset}`}
      initial={{ opacity: 0, y: 0 }}
      animate={{ opacity: [0, 1, 1, 0], y: [-10, 0, 0, 10] }}
      transition={{
        duration: 4,
        repeat: Infinity,
        delay: offset,
        ease: 'easeInOut',
      }}
    >
      <g transform={`translate(${x}, ${y})`}>
        {/* Icon background */}
        <circle
          cx="0"
          cy="0"
          r="10"
          fill="rgba(0, 212, 255, 0.1)"
          stroke="url(#glowGradient)"
          strokeWidth="1"
        />
        {/* Icon */}
        <path
          d={pathData}
          fill="url(#glowGradient)"
          opacity="0.8"
        />
        {/* Glow effect */}
        <circle
          cx="0"
          cy="0"
          r="12"
          fill="none"
          stroke="url(#glowGradient)"
          strokeWidth="0.5"
          opacity="0.3"
        />
      </g>
    </motion.g>
  );
};

const SEOGrowthVisualization = () => {
  const svgRef = useRef(null);
  const [isAnimating, setIsAnimating] = useState(true);

  // Generate smooth curve points
  const generateCurvePoints = () => {
    const points = [];
    const startX = 100;
    const endX = 800;
    const startY = 320;
    const endY = 100;
    const steps = 100;

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      // Ease-out cubic for smooth upward curve
      const easeT = 1 - Math.pow(1 - t, 3);
      const x = startX + (endX - startX) * t;
      const y = startY - (startY - endY) * easeT;
      points.push([x, y]);
    }

    return points;
  };

  const curvePoints = generateCurvePoints();

  // Generate path string
  const generatePathString = (endIndex) => {
    let pathString = `M ${curvePoints[0][0]} ${curvePoints[0][1]}`;
    for (let i = 1; i <= endIndex && i < curvePoints.length; i++) {
      pathString += ` L ${curvePoints[i][0]} ${curvePoints[i][1]}`;
    }
    return pathString;
  };

  // SVG paths for icons
  const iconPaths = {
    magnifier: 'M-3,-3 m0,-4 a4,4 0 1,0 8,0 a4,4 0 1,0 -8,0 m6,6 l2,2 m-8,-8 l2,2',
    arrow: 'M0,-4 L0,4 M-3,1 L0,4 L3,1',
    dataCloud: 'M-4,-2 Q-5,0 -4,2 L4,2 Q5,0 4,-2 Q3,-3 2,-3 Q1,-4 0,-4 Q-1,-4 -2,-3 Q-3,-3 -4,-2',
  };

  const icons = [
    { pathData: iconPaths.magnifier, label: 'magnifier', offset: 0 },
    { pathData: iconPaths.arrow, label: 'arrow', offset: 1.5 },
    { pathData: iconPaths.dataCloud, label: 'cloud', offset: 3 },
  ];

  return (
    <div className="flex-1 flex items-center justify-center min-h-full w-full">
      <div className="w-full max-w-2xl aspect-square relative">
        <svg
          ref={svgRef}
          viewBox="0 0 900 400"
          className="w-full h-full"
          style={{ filter: 'drop-shadow(0 0 20px rgba(0, 212, 255, 0.1))' }}
        >
          {/* Gradients */}
          <defs>
            <linearGradient id="glowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00d4ff" stopOpacity="1" />
              <stop offset="100%" stopColor="#0088ff" stopOpacity="0.8" />
            </linearGradient>

            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#00d4ff" stopOpacity="1" />
            </linearGradient>

            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="softGlow">
              <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background grid (subtle) */}
          <g opacity="0.03" stroke="url(#glowGradient)" strokeWidth="0.5">
            {[0, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((x) => (
              <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="400" />
            ))}
            {[0, 100, 200, 300, 400].map((y) => (
              <line key={`h-${y}`} x1="0" y1={y} x2="900" y2={y} />
            ))}
          </g>

          {/* Axes */}
          <g opacity="0.2" stroke="url(#glowGradient)" strokeWidth="1">
            {/* X axis */}
            <line x1="60" y1="350" x2="850" y2="350" />
            {/* Y axis */}
            <line x1="60" y1="50" x2="60" y2="350" />
          </g>

          {/* Axis labels */}
          <text x="870" y="355" fontSize="12" fill="url(#glowGradient)" opacity="0.6">
            Time
          </text>
          <text x="30" y="30" fontSize="12" fill="url(#glowGradient)" opacity="0.6">
            Growth
          </text>

          {/* Floating icons */}
          {icons.map((icon) => (
            <FloatingIcon
              key={icon.label}
              pathData={icon.pathData}
              label={icon.label}
              progress={0.5}
              offset={icon.offset}
            />
          ))}

          {/* Animated line with stroke animation */}
          <motion.path
            d={generatePathString(curvePoints.length - 1)}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#glow)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: 3,
              ease: 'easeInOut',
            }}
            opacity="0.9"
          />

          {/* Secondary glow line */}
          <motion.path
            d={generatePathString(curvePoints.length - 1)}
            fill="none"
            stroke="url(#glowGradient)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: 3.2,
              ease: 'easeInOut',
            }}
          />

          {/* Glowing points on the curve */}
          {curvePoints.map((point, index) => {
            // Show points every 10 steps for better visual
            if (index % 10 !== 0) return null;
            return (
              <GlowingPoint
                key={`point-${index}`}
                cx={point[0]}
                cy={point[1]}
                index={index / 10}
                totalPoints={curvePoints.length / 10}
              />
            );
          })}

          {/* Animated trailing dots along the line */}
          <motion.g>
            {[0, 1, 2, 3, 4, 5].map((offset) => {
              const pathLength = curvePoints.length;
              const pointIndex = Math.floor((pathLength - 1) * ((offset * 0.15) % 1));
              const point = curvePoints[Math.min(pointIndex, curvePoints.length - 1)];

              return (
                <motion.circle
                  key={`trailing-${offset}`}
                  cx={point[0]}
                  cy={point[1]}
                  r="3"
                  fill="url(#glowGradient)"
                  opacity={Math.max(0, 1 - offset * 0.2)}
                  animate={{
                    cx: point[0],
                    cy: point[1],
                  }}
                  transition={{
                    duration: 0.1,
                    ease: 'linear',
                  }}
                />
              );
            })}
          </motion.g>

          {/* Highlight points at start and end */}
          <circle
            cx={curvePoints[0][0]}
            cy={curvePoints[0][1]}
            r="5"
            fill="none"
            stroke="url(#glowGradient)"
            strokeWidth="2"
            opacity="0.6"
          />
          <circle
            cx={curvePoints[0][0]}
            cy={curvePoints[0][1]}
            r="3"
            fill="url(#glowGradient)"
            opacity="0.8"
          />

          <motion.circle
            cx={curvePoints[curvePoints.length - 1][0]}
            cy={curvePoints[curvePoints.length - 1][1]}
            r="6"
            fill="none"
            stroke="url(#glowGradient)"
            strokeWidth="2.5"
            animate={{
              r: [6, 10, 6],
              opacity: [1, 0.5, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <circle
            cx={curvePoints[curvePoints.length - 1][0]}
            cy={curvePoints[curvePoints.length - 1][1]}
            r="3"
            fill="url(#glowGradient)"
          />
        </svg>

        {/* Corner accent */}
        <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-cyan-400/30 rounded-tl-2xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-cyan-400/30 rounded-br-2xl pointer-events-none" />
      </div>
    </div>
  );
};

export default SEOGrowthVisualization;