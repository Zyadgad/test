import React, { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, useTexture } from '@react-three/drei';
import * as THREE from 'three';

const OrbMaterial = ({ mousePos }) => {
  const meshRef = useRef(null);
  const rotationRef = useRef({ x: 0, y: 0 });
  const targetRotationRef = useRef({ x: 0, y: 0 });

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
    if (meshRef.current) {
      // Smooth rotation towards target
      rotationRef.current.x += (targetRotationRef.current.x - rotationRef.current.x) * 0.08;
      rotationRef.current.y += (targetRotationRef.current.y - rotationRef.current.y) * 0.08;

      meshRef.current.rotation.x = rotationRef.current.x;
      meshRef.current.rotation.y = rotationRef.current.y;

      // Auto rotation
      meshRef.current.rotation.z += 0.0003;
    }
  });

  return (
    <Sphere ref={meshRef} args={[1.2, 32, 32]} scale={1}>
      <meshPhongMaterial
        color="#ff6a00"
        emissive="#ff6a00"
        emissiveIntensity={0.4}
        shininess={100}
        wireframe={false}
      />
    </Sphere>
  );
};

const OrbWireframe = ({ mousePos }) => {
  const meshRef = useRef(null);
  const rotationRef = useRef({ x: 0, y: 0 });
  const targetRotationRef = useRef({ x: 0, y: 0 });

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
    if (meshRef.current) {
      // Smooth rotation towards target
      rotationRef.current.x += (targetRotationRef.current.x - rotationRef.current.x) * 0.08;
      rotationRef.current.y += (targetRotationRef.current.y - rotationRef.current.y) * 0.08;

      meshRef.current.rotation.x = rotationRef.current.x;
      meshRef.current.rotation.y = rotationRef.current.y;

      // Auto rotation (opposite direction)
      meshRef.current.rotation.z -= 0.0002;
    }
  });

  return (
    <Sphere ref={meshRef} args={[1.35, 32, 32]} scale={1}>
      <meshPhongMaterial
        color="#000000"
        emissive="#ff6a00"
        emissiveIntensity={0.2}
        wireframe={true}
        transparent={true}
        opacity={0.6}
      />
    </Sphere>
  );
};

const OrbInner = () => {
  const meshRef = useRef(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.0008;
      meshRef.current.rotation.y += 0.0012;
    }
  });

  return (
    <Sphere ref={meshRef} args={[0.8, 32, 32]} scale={1}>
      <meshPhongMaterial
        color="#1a1a1a"
        emissive="#ff6a00"
        emissiveIntensity={0.3}
        shininess={80}
      />
    </Sphere>
  );
};

const OrbScene = () => {
  return (
    <>
      {/* Optimized Lighting */}
      <ambientLight intensity={0.5} color="#ff6a00" />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#ff6a00" />
      <pointLight position={[-5, -5, 5]} intensity={0.6} color="#00d4ff" />

      {/* Orbs */}
      <OrbInner />
      <OrbMaterial />
      <OrbWireframe />
    </>
  );
};

const ReactiveOrb = () => {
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
          <OrbScene />
        </Canvas>

        {/* Glow effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-b from-amber-900/20 via-transparent to-transparent pointer-events-none" />
        <div className="absolute inset-0 rounded-full shadow-[inset_0_0_60px_rgba(255,106,0,0.15)] pointer-events-none" />
      </div>
    </div>
  );
};

export default ReactiveOrb;