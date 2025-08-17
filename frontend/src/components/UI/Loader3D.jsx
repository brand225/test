import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Box, Sphere } from '@react-three/drei';
import { gsap } from 'gsap';

// 3D Code Matrix Component
const CodeMatrix = () => {
  const groupRef = useRef();
  const codeLines = [
    'const portfolio = new Portfolio()',
    'import { Engineer } from "ai"',
    'function createAwesome() {',
    '  return innovation;',
    '}',
    'AI.initialize()',
    'render(<Portfolio />)'
  ];

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.1;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {codeLines.map((line, index) => (
        <Text
          key={index}
          position={[0, 2 - index * 0.6, index * 0.1]}
          fontSize={0.3}
          color={index === 0 ? "#60a5fa" : "#ffffff"}
          anchorX="center"
          anchorY="middle"
          font="/fonts/FiraCode-Regular.ttf"
        >
          {line}
        </Text>
      ))}
    </group>
  );
};

// 3D Geometric Loader
const GeometricLoader = () => {
  const meshRefs = useRef([]);

  useFrame((state) => {
    meshRefs.current.forEach((mesh, index) => {
      if (mesh) {
        mesh.rotation.x = state.clock.elapsedTime + index;
        mesh.rotation.y = state.clock.elapsedTime * 0.5 + index;
        mesh.position.y = Math.sin(state.clock.elapsedTime + index) * 0.5;
      }
    });
  });

  return (
    <group>
      {[...Array(5)].map((_, index) => (
        <Box
          key={index}
          ref={el => meshRefs.current[index] = el}
          args={[0.3, 0.3, 0.3]}
          position={[
            Math.cos((index / 5) * Math.PI * 2) * 2,
            0,
            Math.sin((index / 5) * Math.PI * 2) * 2
          ]}
        >
          <meshStandardMaterial
            color={index % 2 === 0 ? "#3b82f6" : "#60a5fa"}
            emissive={index % 2 === 0 ? "#1e40af" : "#2563eb"}
            transparent
            opacity={0.8}
          />
        </Box>
      ))}
    </group>
  );
};

// Progress Bar Component
const ProgressBar = ({ progress }) => {
  return (
    <div className="w-80 h-2 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm border border-white/30">
      <div 
        className="h-full bg-gradient-to-r from-blue-500 to-blue-300 rounded-full transition-all duration-300 ease-out relative"
        style={{ width: `${progress}%` }}
      >
        <div className="absolute inset-0 bg-white/30 animate-pulse rounded-full"></div>
      </div>
    </div>
  );
};

// Loading Text Component
const LoadingText = ({ stage }) => {
  const messages = [
    "Initialisation des systèmes 3D...",
    "Chargement des modèles AI...",
    "Configuration de l'interface...", 
    "Optimisation des animations...",
    "Finalisation de l'expérience..."
  ];

  return (
    <div className="text-center space-y-4">
      <h2 className="text-2xl font-bold text-white">
        Construction du Portfolio
      </h2>
      <p className="text-blue-300 text-lg font-medium">
        {messages[stage] || "Préparation en cours..."}
      </p>
    </div>
  );
};

const Loader3D = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef();
  const canvasRef = useRef();

  useEffect(() => {
    const tl = gsap.timeline();

    // Entrance animation
    tl.fromTo(containerRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1, ease: 'power2.out' }
    );

    // Progress simulation
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + Math.random() * 15 + 5;
        
        if (newProgress >= 100) {
          clearInterval(progressInterval);
          
          // Exit animation
          setTimeout(() => {
            gsap.to(containerRef.current, {
              opacity: 0,
              scale: 0.9,
              rotationY: 90,
              duration: 1,
              ease: 'power2.in',
              onComplete: () => {
                setIsVisible(false);
                onComplete();
              }
            });
          }, 500);
          
          return 100;
        }
        
        // Update stage based on progress
        const newStage = Math.floor((newProgress / 100) * 5);
        if (newStage !== stage) {
          setStage(newStage);
        }
        
        return newProgress;
      });
    }, 200);

    return () => clearInterval(progressInterval);
  }, [onComplete, stage]);

  if (!isVisible) return null;

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900"
      style={{
        background: `
          radial-gradient(circle at 20% 30%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
          radial-gradient(circle at 80% 70%, rgba(96, 165, 250, 0.2) 0%, transparent 50%),
          linear-gradient(135deg, #0f172a 0%, #1e293b 100%)
        `
      }}
    >
      
      {/* Background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="text-center space-y-12 z-10">
        
        {/* 3D Canvas Scene */}
        <div className="relative w-96 h-64">
          <Canvas 
            ref={canvasRef}
            camera={{ position: [0, 0, 8], fov: 60 }}
            className="rounded-lg"
          >
            <ambientLight intensity={0.4} />
            <pointLight position={[10, 10, 10]} intensity={0.8} color="#3b82f6" />
            <pointLight position={[-10, -10, -10]} intensity={0.3} color="#60a5fa" />
            
            {stage < 3 ? <CodeMatrix /> : <GeometricLoader />}
            
            <OrbitControls 
              enableZoom={false} 
              enablePan={false}
              autoRotate 
              autoRotateSpeed={1}
            />
          </Canvas>
        </div>

        {/* Loading Text */}
        <LoadingText stage={stage} />

        {/* Progress Bar */}
        <div className="space-y-4">
          <ProgressBar progress={progress} />
          <p className="text-blue-200 text-sm">
            {Math.round(progress)}% terminé
          </p>
        </div>

        {/* Loading Dots */}
        <div className="flex justify-center space-x-2">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 bg-blue-400 rounded-full animate-bounce"
              style={{
                animationDelay: `${i * 0.2}s`,
                animationDuration: '1s'
              }}
            />
          ))}
        </div>

        {/* Brand */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <p className="text-white/60 text-sm">
            Powered by{' '}
            <span className="text-blue-400 font-semibold">Alex Chen</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Loader3D;