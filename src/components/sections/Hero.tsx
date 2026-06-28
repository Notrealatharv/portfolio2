import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import { useRef, useEffect } from 'react';
import * as THREE from 'three';

const Interactive3DScene = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    // Smoothly rotate toward mouse position + auto-rotation
    const targetX = mouse.current.y * 0.8 + state.clock.getElapsedTime() * 0.15;
    const targetY = mouse.current.x * 0.8 + state.clock.getElapsedTime() * 0.15;
    
    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetX, 0.05);
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetY, 0.05);
  });

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <mesh ref={meshRef}>
        <dodecahedronGeometry args={[1.5, 0]} />
        <MeshDistortMaterial
          color="#3b82f6"
          distort={0.3}
          speed={2}
          roughness={0.1}
          metalness={0.9}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </Float>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen overflow-hidden flex items-center bg-transparent">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} color="#3b82f6" />
          <directionalLight position={[-10, -10, -5]} intensity={1} color="#a855f7" />
          <pointLight position={[0, 0, 5]} intensity={0.5} />
          
          {/* Position the 3D model shifted to the right on desktop, centered on mobile */}
          <group position={[window.innerWidth > 768 ? 1.2 : 0, 0, 0]}>
            <Interactive3DScene />
          </group>
        </Canvas>
      </div>

      {/* Subtle overlay to guarantee text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-1 pointer-events-none" />

      {/* Hero Content */}
      <div className="relative pl-[10vw] z-10 select-none">
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-black tracking-tight text-foreground"
        >
          Atharv Kate
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-muted-foreground mt-4 font-medium"
        >
          Computer Science Engineer • Creative Developer
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2"
        >
          <div className="w-1 h-2 rounded-full bg-muted-foreground/50" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
