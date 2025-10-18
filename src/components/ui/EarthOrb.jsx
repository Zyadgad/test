import React, { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, useTexture } from '@react-three/drei';
import * as THREE from 'three';

// Data points for connections
const connectionPoints = [
  { lat: 51.5074, lon: -0.1278 }, // London
  { lat: 40.7128, lon: -74.0060 }, // New York
  { lat: 35.6762, lon: 139.6503 }, // Tokyo
  { lat: -33.8688, lon: 151.2093 }, // Sydney
  { lat: 48.8566, lon: 2.3522 }, // Paris
  { lat: 37.7749, lon: -122.4194 }, // San Francisco
];

// Convert lat/lon to 3D position on sphere
const latLonToXYZ = (lat, lon, radius) => {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  
  return [x, y, z];
};

// Earth Material with texture
const EarthMaterial = ({ mousePos }) => {
  const meshRef = useRef(null);
  const rotationRef = useRef({ x: 0, y: 0 });
  const targetRotationRef = useRef({ x: 0, y: 0 });
  const textureRef = useRef(null);

  useEffect(() => {
    // Create Earth texture procedurally
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    // Ocean
    ctx.fillStyle = '#1a4d7a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Continents (simplified)
    ctx.fillStyle = '#2d5a3d';
    
    // North America
    ctx.beginPath();
    ctx.ellipse(400, 350, 150, 200, 0.3, 0, Math.PI * 2);
    ctx.fill();
    
    // South America
    ctx.beginPath();
    ctx.ellipse(550, 500, 80, 120, 0.4, 0, Math.PI * 2);
    ctx.fill();
    
    // Europe
    ctx.beginPath();
    ctx.ellipse(1050, 250, 80, 60, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Africa
    ctx.beginPath();
    ctx.ellipse(1100, 450, 100, 120, 0.1, 0, Math.PI * 2);
    ctx.fill();
    
    // Asia
    ctx.beginPath();
    ctx.ellipse(1400, 350, 250, 180, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Australia
    ctx.beginPath();
    ctx.ellipse(1550, 550, 60, 70, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Clouds
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    for (let i = 0; i < 20; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 40 + 20, 0, Math.PI * 2);
      ctx.fill();
    }

    const texture = new THREE.CanvasTexture(canvas);
    textureRef.current = texture;
  }, []);

  useEffect(() => {
    const handleMouseMove = (event) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = -(event.clientY / window.innerHeight) * 2 + 1;
      targetRotationRef.current = { x: y * 0.5, y: x * 0.5 };
    };

    const handleMouseLeave = () => {
      targetRotationRef.current = { x: 0, y: 0 };
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useFrame(() => {
    if (meshRef.current && textureRef.current) {
      // Smooth rotation towards target
      rotationRef.current.x += (targetRotationRef.current.x - rotationRef.current.x) * 0.08;
      rotationRef.current.y += (targetRotationRef.current.y - rotationRef.current.y) * 0.08;

      meshRef.current.rotation.x = rotationRef.current.x;
      meshRef.current.rotation.y = rotationRef.current.y;

      // Auto rotation
      meshRef.current.rotation.z += 0.0001;
    }
  });

  return (
    <Sphere ref={meshRef} args={[1.2, 64, 64]} scale={1}>
      <meshPhongMaterial
        map={textureRef.current}
        shininess={5}
        wireframe={false}
      />
    </Sphere>
  );
};

// Connection lines and particles
const ConnectionLines = () => {
  const linesRef = useRef(null);
  const groupRef = useRef(null);
  const rotationRef = useRef(0);

  useFrame(() => {
    if (groupRef.current) {
      rotationRef.current += 0.0001;
      groupRef.current.rotation.y = rotationRef.current;
    }
  });

  useEffect(() => {
    if (!linesRef.current) return;

    const geometry = new THREE.BufferGeometry();
    const positions = [];

    // Create lines between connection points
    for (let i = 0; i < connectionPoints.length; i++) {
      const p1 = latLonToXYZ(connectionPoints[i].lat, connectionPoints[i].lon, 1.2);
      const p2 = latLonToXYZ(connectionPoints[(i + 1) % connectionPoints.length].lat, connectionPoints[(i + 1) % connectionPoints.length].lon, 1.2);
      
      positions.push(...p1);
      positions.push(...p2);
    }

    // Diagonal connections
    for (let i = 0; i < connectionPoints.length; i++) {
      const idx1 = i;
      const idx2 = (i + Math.floor(connectionPoints.length / 2)) % connectionPoints.length;
      const p1 = latLonToXYZ(connectionPoints[idx1].lat, connectionPoints[idx1].lon, 1.2);
      const p2 = latLonToXYZ(connectionPoints[idx2].lat, connectionPoints[idx2].lon, 1.2);
      
      positions.push(...p1);
      positions.push(...p2);
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));

    linesRef.current.geometry = geometry;
  }, []);

  return (
    <group ref={groupRef}>
      <lineSegments ref={linesRef}>
        <bufferGeometry />
        <lineBasicMaterial
          color="#00d4ff"
          transparent={true}
          opacity={0.4}
          linewidth={1}
        />
      </lineSegments>

      {/* Connection point lights */}
      {connectionPoints.map((point, idx) => {
        const pos = latLonToXYZ(point.lat, point.lon, 1.2);
        return (
          <group key={idx} position={pos}>
            <mesh>
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshBasicMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={0.8} />
            </mesh>
            <pointLight color="#00d4ff" intensity={0.5} distance={2} />
          </group>
        );
      })}
    </group>
  );
};

// Atmosphere glow
const Atmosphere = () => {
  return (
    <Sphere args={[1.25, 32, 32]} scale={1}>
      <meshBasicMaterial
        color="#00d4ff"
        transparent={true}
        opacity={0.1}
        wireframe={false}
      />
    </Sphere>
  );
};

const EarthScene = () => {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.6} color="#ffffff" />
      <pointLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
      <pointLight position={[-5, -5, 5]} intensity={0.5} color="#00d4ff" />

      {/* Earth and connections */}
      <EarthMaterial />
      <ConnectionLines />
      <Atmosphere />
    </>
  );
};

const EarthOrb = () => {
  return (
    <div className="flex-1 flex items-center justify-center min-h-full">
      <div className="w-full max-w-md aspect-square relative">
        <Canvas
          camera={{ position: [0, 0, 3], fov: 50 }}
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            overflow: 'hidden',
          }}
          gl={{ 
            antialias: false, 
            alpha: true, 
            preserveDrawingBuffer: false,
            powerPreference: 'high-performance'
          }}
          dpr={[1, 1.2]}
        >
          <EarthScene />
        </Canvas>

        {/* Glow effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-b from-blue-900/20 via-transparent to-transparent pointer-events-none" />
        <div className="absolute inset-0 rounded-full shadow-[inset_0_0_60px_rgba(0,212,255,0.15)] pointer-events-none" />
      </div>
    </div>
  );
};

export default EarthOrb;