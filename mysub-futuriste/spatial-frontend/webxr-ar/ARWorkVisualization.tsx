import React, { useState, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ARButton, XR } from '@react-three/xr';
import { Text, Box, Sphere, Plane } from '@react-three/drei';
import * as THREE from 'three';

/**
 * 🌐 Réalité Augmentée WebXR - Visualisation des Travaux
 * 
 * Ce composant utilise WebXR pour superposer des informations 3D
 * sur l'environnement réel de l'utilisateur
 */
const ARWorkVisualization: React.FC = () => {
  const [isARSupported, setIsARSupported] = useState(false);
  const [isARSessionActive, setIsARSessionActive] = useState(false);
  const [workType, setWorkType] = useState('isolation');
  const [measurements, setMeasurements] = useState({
    length: 0,
    width: 0,
    height: 0
  });

  useEffect(() => {
    // Vérifier le support WebXR
    if ('xr' in navigator) {
      navigator.xr?.isSessionSupported('immersive-ar').then((supported) => {
        setIsARSupported(supported);
      });
    }
  }, []);

  // Composant 3D - Isolation thermique
  const InsulationVisualization: React.FC = () => {
    const groupRef = useRef<THREE.Group>(null);
    
    useFrame((state) => {
      if (!groupRef.current) return;
      
      const time = state.clock.getElapsedTime();
      groupRef.current.rotation.y = time * 0.1;
    });
    
    return (
      <group ref={groupRef}>
        {/* Mur avec isolation */}
        <Box position={[0, 0, 0]} args={[4, 3, 0.2]}>
          <meshStandardMaterial color="#8B4513" />
        </Box>
        
        {/* Couche d'isolation */}
        <Box position={[0, 0, -0.15]} args={[4, 3, 0.1]}>
          <meshStandardMaterial 
            color="#FFD700" 
            transparent 
            opacity={0.7}
            emissive="#FFA500"
            emissiveIntensity={0.3}
          />
        </Box>
        
        {/* Particules de chaleur */}
        {Array.from({ length: 20 }, (_, i) => (
          <Sphere
            key={i}
            position={[
              (Math.random() - 0.5) * 3,
              (Math.random() - 0.5) * 2,
              Math.random() * 0.5
            ]}
            args={[0.02]}
          >
            <meshStandardMaterial
              color="#FF4500"
              emissive="#FF0000"
              emissiveIntensity={0.8}
            />
          </Sphere>
        ))}
        
        {/* Texte informatif */}
        <Text
          position={[0, 2, 0]}
          fontSize={0.3}
          color="#00FF00"
          anchorX="center"
          anchorY="middle"
        >
          Isolation Thermique
        </Text>
        
        <Text
          position={[0, 1.5, 0]}
          fontSize={0.2}
          color="#FFFFFF"
          anchorX="center"
          anchorY="middle"
        >
          Épaisseur: 10cm
        </Text>
        
        <Text
          position={[0, 1, 0]}
          fontSize={0.2}
          color="#FFFFFF"
          anchorX="center"
          anchorY="middle"
        >
          R-Value: 3.5
        </Text>
      </group>
    );
  };

  // Composant 3D - Fenêtres
  const WindowVisualization: React.FC = () => {
    const groupRef = useRef<THREE.Group>(null);
    
    useFrame((state) => {
      if (!groupRef.current) return;
      
      const time = state.clock.getElapsedTime();
      groupRef.current.rotation.y = time * 0.05;
    });
    
    return (
      <group ref={groupRef}>
        {/* Cadre de fenêtre */}
        <Box position={[0, 0, 0]} args={[2, 1.5, 0.1]}>
          <meshStandardMaterial color="#654321" />
        </Box>
        
        {/* Vitrage */}
        <Box position={[0, 0, 0.05]} args={[1.8, 1.3, 0.02]}>
          <meshStandardMaterial 
            color="#87CEEB" 
            transparent 
            opacity={0.3}
            emissive="#4169E1"
            emissiveIntensity={0.2}
          />
        </Box>
        
        {/* Texte informatif */}
        <Text
          position={[0, 1, 0]}
          fontSize={0.3}
          color="#00FF00"
          anchorX="center"
          anchorY="middle"
        >
          Fenêtres Double Vitrage
        </Text>
        
        <Text
          position={[0, 0.5, 0]}
          fontSize={0.2}
          color="#FFFFFF"
          anchorX="center"
          anchorY="middle"
        >
          U-Value: 1.2 W/m²K
        </Text>
      </group>
    );
  };

  // Composant 3D - Chauffage
  const HeatingVisualization: React.FC = () => {
    const groupRef = useRef<THREE.Group>(null);
    
    useFrame((state) => {
      if (!groupRef.current) return;
      
      const time = state.clock.getElapsedTime();
      groupRef.current.rotation.y = time * 0.1;
    });
    
    return (
      <group ref={groupRef}>
        {/* Pompe à chaleur */}
        <Box position={[0, 0, 0]} args={[1, 1.5, 0.8]}>
          <meshStandardMaterial color="#C0C0C0" />
        </Box>
        
        {/* Flux d'air chaud */}
        {Array.from({ length: 15 }, (_, i) => (
          <Sphere
            key={i}
            position={[
              (Math.random() - 0.5) * 2,
              Math.random() * 2,
              (Math.random() - 0.5) * 2
            ]}
            args={[0.05]}
          >
            <meshStandardMaterial
              color="#FFA500"
              emissive="#FF4500"
              emissiveIntensity={0.6}
            />
          </Sphere>
        ))}
        
        {/* Texte informatif */}
        <Text
          position={[0, 2, 0]}
          fontSize={0.3}
          color="#00FF00"
          anchorX="center"
          anchorY="middle"
        >
          Pompe à Chaleur
        </Text>
        
        <Text
          position={[0, 1.5, 0]}
          fontSize={0.2}
          color="#FFFFFF"
          anchorX="center"
          anchorY="middle"
        >
          COP: 4.2
        </Text>
      </group>
    );
  };

  // Rendu du composant 3D selon le type de travaux
  const renderWorkVisualization = () => {
    switch (workType) {
      case 'isolation':
        return <InsulationVisualization />;
      case 'windows':
        return <WindowVisualization />;
      case 'heating':
        return <HeatingVisualization />;
      default:
        return <InsulationVisualization />;
    }
  };

  if (!isARSupported) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)',
        color: 'white',
        fontFamily: 'Inter, sans-serif'
      }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>
          🥽 Réalité Augmentée Non Supportée
        </h2>
        <p style={{ fontSize: '1.2rem', opacity: 0.8, textAlign: 'center', maxWidth: '600px' }}>
          Votre navigateur ne supporte pas WebXR. Veuillez utiliser un navigateur compatible 
          comme Chrome sur Android ou Edge sur HoloLens pour profiter de la réalité augmentée.
        </p>
        <div style={{ marginTop: '30px' }}>
          <button
            onClick={() => window.location.href = '/simulation'}
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: '25px',
              padding: '15px 30px',
              color: 'white',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            Retour à la Simulation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000' }}>
      {/* Interface de contrôle AR */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        zIndex: 10,
        background: 'rgba(0, 0, 0, 0.7)',
        padding: '20px',
        borderRadius: '15px',
        color: 'white',
        fontFamily: 'Inter, sans-serif'
      }}>
        <h3 style={{ margin: '0 0 15px 0', fontSize: '1.2rem' }}>
          🥽 Contrôles AR
        </h3>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            Type de travaux:
          </label>
          <select
            value={workType}
            onChange={(e) => setWorkType(e.target.value)}
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '5px',
              padding: '8px',
              color: 'white',
              width: '100%'
            }}
          >
            <option value="isolation">Isolation Thermique</option>
            <option value="windows">Fenêtres</option>
            <option value="heating">Chauffage</option>
          </select>
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            Longueur (m):
          </label>
          <input
            type="number"
            value={measurements.length}
            onChange={(e) => setMeasurements({...measurements, length: Number(e.target.value)})}
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '5px',
              padding: '8px',
              color: 'white',
              width: '100%'
            }}
          />
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            Largeur (m):
          </label>
          <input
            type="number"
            value={measurements.width}
            onChange={(e) => setMeasurements({...measurements, width: Number(e.target.value)})}
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '5px',
              padding: '8px',
              color: 'white',
              width: '100%'
            }}
          />
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            Hauteur (m):
          </label>
          <input
            type="number"
            value={measurements.height}
            onChange={(e) => setMeasurements({...measurements, height: Number(e.target.value)})}
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '5px',
              padding: '8px',
              color: 'white',
              width: '100%'
            }}
          />
        </div>
        
        <div style={{
          background: 'rgba(0, 255, 136, 0.2)',
          padding: '10px',
          borderRadius: '8px',
          fontSize: '0.9rem'
        }}>
          <div>Surface: {(measurements.length * measurements.width).toFixed(2)} m²</div>
          <div>Volume: {(measurements.length * measurements.width * measurements.height).toFixed(2)} m³</div>
        </div>
      </div>

      {/* Instructions AR */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'rgba(0, 0, 0, 0.8)',
        padding: '15px 25px',
        borderRadius: '25px',
        color: 'white',
        textAlign: 'center',
        fontFamily: 'Inter, sans-serif'
      }}>
        <div style={{ fontSize: '1rem', marginBottom: '5px' }}>
          🥽 Pointez votre appareil vers une surface plane
        </div>
        <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>
          Appuyez sur "Entrer en AR" pour commencer
        </div>
      </div>

      {/* Canvas WebXR */}
      <XR>
        <Canvas
          camera={{ position: [0, 0, 0], fov: 75 }}
          style={{ width: '100%', height: '100%' }}
        >
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          
          {/* Contenu AR */}
          {renderWorkVisualization()}
          
          {/* Plan de référence AR */}
          <Plane
            position={[0, -1.5, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            args={[10, 10]}
          >
            <meshStandardMaterial
              color="#00FF00"
              transparent
              opacity={0.3}
              wireframe
            />
          </Plane>
        </Canvas>
        
        {/* Bouton AR */}
        <ARButton
          style={{
            position: 'absolute',
            bottom: '80px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            borderRadius: '25px',
            padding: '15px 30px',
            color: 'white',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 8px 32px rgba(102, 126, 234, 0.3)'
          }}
        >
          🥽 Entrer en AR
        </ARButton>
      </XR>
    </div>
  );
};

export default ARWorkVisualization;
