import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Text, Box, Sphere, Plane } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { styled } from '@mui/material/styles';

// 🎨 Composants stylisés futuristes
const QuantumContainer = styled('div')(({ theme }) => ({
  position: 'relative',
  width: '100vw',
  height: '100vh',
  background: `
    radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
    radial-gradient(circle at 40% 80%, rgba(120, 219, 255, 0.3) 0%, transparent 50%),
    linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)
  `,
  overflow: 'hidden',
  fontFamily: '"Inter", sans-serif',
}));

const HolographicUI = styled('div')(({ theme }) => ({
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  background: 'rgba(255, 255, 255, 0.05)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '20px',
  padding: '40px',
  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
  zIndex: 10,
}));

// 🌟 Composant 3D - Particules quantiques
const QuantumParticles: React.FC = () => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const { scene } = useThree();
  
  useEffect(() => {
    if (!meshRef.current) return;
    
    const tempObject = new THREE.Object3D();
    const particleCount = 1000;
    
    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * 100;
      const y = (Math.random() - 0.5) * 100;
      const z = (Math.random() - 0.5) * 100;
      
      tempObject.position.set(x, y, z);
      tempObject.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      tempObject.updateMatrix();
      
      meshRef.current!.setMatrixAt(i, tempObject.matrix);
    }
    
    meshRef.current!.instanceMatrix.needsUpdate = true;
  }, []);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = time * 0.1;
    meshRef.current.rotation.y = time * 0.2;
    
    // Animation des particules
    const tempObject = new THREE.Object3D();
    for (let i = 0; i < 1000; i++) {
      meshRef.current.getMatrixAt(i, tempObject.matrix);
      tempObject.matrix.decompose(tempObject.position, tempObject.quaternion, tempObject.scale);
      
      tempObject.position.y += Math.sin(time + i) * 0.01;
      tempObject.rotation.x += 0.01;
      tempObject.rotation.y += 0.01;
      
      tempObject.updateMatrix();
      meshRef.current.setMatrixAt(i, tempObject.matrix);
    }
    
    meshRef.current.instanceMatrix.needsUpdate = true;
  });
  
  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, 1000]}>
      <boxGeometry args={[0.1, 0.1, 0.1]} />
      <meshStandardMaterial
        color="#00ffff"
        emissive="#0066ff"
        emissiveIntensity={0.5}
        transparent
        opacity={0.8}
      />
    </instancedMesh>
  );
};

// 🌐 Composant 3D - Réseau neural quantique
const QuantumNeuralNetwork: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (!groupRef.current) return;
    
    const time = state.clock.getElapsedTime();
    groupRef.current.rotation.y = time * 0.1;
    
    // Animation des nœuds
    groupRef.current.children.forEach((child, index) => {
      if (child instanceof THREE.Mesh) {
        child.position.y = Math.sin(time + index) * 2;
        child.material.emissiveIntensity = 0.5 + Math.sin(time + index) * 0.3;
      }
    });
  });
  
  return (
    <group ref={groupRef}>
      {/* Nœuds du réseau */}
      {Array.from({ length: 20 }, (_, i) => (
        <Sphere key={i} position={[
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20
        ]} args={[0.3]}>
          <meshStandardMaterial
            color="#ff6b6b"
            emissive="#ff0000"
            emissiveIntensity={0.5}
          />
        </Sphere>
      ))}
      
      {/* Connexions */}
      {Array.from({ length: 50 }, (_, i) => (
        <Box key={i} position={[
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20
        ]} args={[0.05, 0.05, 2]}>
          <meshStandardMaterial
            color="#4ecdc4"
            emissive="#00ffff"
            emissiveIntensity={0.3}
          />
        </Box>
      ))}
    </group>
  );
};

// 🎯 Composant 3D - Visualisation des aides
const AidVisualization: React.FC<{ aids: any[] }> = ({ aids }) => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (!groupRef.current) return;
    
    const time = state.clock.getElapsedTime();
    groupRef.current.rotation.y = time * 0.05;
  });
  
  return (
    <group ref={groupRef}>
      {aids.map((aid, index) => (
        <group key={aid.id}>
          {/* Sphère représentant l'aide */}
          <Sphere position={[
            Math.cos(index * Math.PI / 4) * 10,
            Math.sin(index * Math.PI / 4) * 10,
            0
          ]} args={[aid.amount / 5000]}>
            <meshStandardMaterial
              color={aid.isEligible ? "#00ff88" : "#ff6b6b"}
              emissive={aid.isEligible ? "#00aa55" : "#aa0000"}
              emissiveIntensity={0.5}
              transparent
              opacity={0.8}
            />
          </Sphere>
          
          {/* Texte 3D */}
          <Text
            position={[
              Math.cos(index * Math.PI / 4) * 12,
              Math.sin(index * Math.PI / 4) * 12,
              0
            ]}
            fontSize={1}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            {aid.name}
          </Text>
        </group>
      ))}
    </group>
  );
};

// 🎮 Interface principale futuriste
const MySubFuturisteInterface: React.FC = () => {
  const [userData, setUserData] = useState({
    revenus: 25000,
    surface: 80,
    ageLogement: 15,
    coutTravaux: 15000,
    typeTravaux: 'isolation',
    nbHabitants: 3
  });

  const [prediction, setPrediction] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [quantumLevel, setQuantumLevel] = useState(10);
  const [quantumEnergy, setQuantumEnergy] = useState(100);
  const [aids, setAids] = useState([]);
  const [arMode, setArMode] = useState(false);

  // 🎯 Simulation de prédiction IA quantique
  const simulateQuantumPrediction = async () => {
    setLoading(true);
    
    // Simulation d'un délai de calcul quantique
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const probability = Math.random() * 0.4 + 0.6; // 60-100%
    const eligibility = probability > 0.7;
    
    const simulatedAids = [];
    
    if (eligibility && userData.typeTravaux === 'isolation') {
      simulatedAids.push({
        id: 1,
        name: 'CEE - Isolation Quantique',
        amount: Math.min(userData.coutTravaux * 0.3, 15000),
        probability: 0.9,
        description: 'Certificats d\'Économies d\'Énergie Quantiques',
        isEligible: true,
        quantumBoost: 15
      });
    }

    if (eligibility && userData.revenus < 30000) {
      simulatedAids.push({
        id: 2,
        name: 'MaPrimeRénov\' Quantique',
        amount: Math.min(userData.coutTravaux * 0.5, 20000),
        probability: 0.85,
        description: 'Aide de l\'État avec IA Quantique',
        isEligible: true,
        quantumBoost: 20
      });
    }

    if (eligibility && userData.ageLogement > 2) {
      simulatedAids.push({
        id: 3,
        name: 'TVA Quantique 5.5%',
        amount: userData.coutTravaux * 0.145,
        probability: 0.95,
        description: 'Taux réduit avec optimisation quantique',
        isEligible: true,
        quantumBoost: 10
      });
    }

    setAids(simulatedAids);
    
    setPrediction({
      eligibility,
      probability,
      confidence: Math.min(Math.abs(probability - 0.5) * 2, 1.0),
      recommendedAids: simulatedAids,
      quantumOptimized: true,
      timestamp: new Date().toISOString(),
      quantumSignature: Math.random().toString(36).substring(7)
    });

    setLoading(false);
  };

  // 🎯 Calcul du total des aides avec boost quantique
  const totalAids = prediction?.recommendedAids?.reduce((sum: number, aid: any) => 
    sum + aid.amount + (aid.quantumBoost || 0), 0) || 0;

  return (
    <QuantumContainer>
      {/* 🌟 Environnement 3D */}
      <Canvas
        camera={{ position: [0, 0, 30], fov: 75 }}
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00ffff" />
        
        <QuantumParticles />
        <QuantumNeuralNetwork />
        <AidVisualization aids={aids} />
        
        <OrbitControls enablePan={false} enableZoom={false} />
      </Canvas>

      {/* 🎨 Interface holographique */}
      <HolographicUI>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* Header Futuriste */}
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <motion.h1
              style={{
                fontSize: '3rem',
                fontWeight: 700,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '10px'
              }}
              animate={{ 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              🚀 MySub Futuriste v4.0.0
            </motion.h1>
            
            <p style={{ 
              fontSize: '1.2rem', 
              color: 'rgba(255,255,255,0.8)', 
              marginBottom: '20px' 
            }}>
              L'intelligence quantique européenne de la rénovation énergétique
            </p>

            {/* Indicateurs quantiques */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '20px' }}>
              <div style={{
                background: 'rgba(102, 126, 234, 0.2)',
                padding: '10px 20px',
                borderRadius: '25px',
                border: '1px solid rgba(102, 126, 234, 0.5)'
              }}>
                <span style={{ color: '#667eea', fontWeight: 'bold' }}>
                  Niveau Quantique: {quantumLevel}
                </span>
              </div>
              <div style={{
                background: 'rgba(118, 75, 162, 0.2)',
                padding: '10px 20px',
                borderRadius: '25px',
                border: '1px solid rgba(118, 75, 162, 0.5)'
              }}>
                <span style={{ color: '#764ba2', fontWeight: 'bold' }}>
                  Énergie: {quantumEnergy}%
                </span>
              </div>
              <div style={{
                background: 'rgba(0, 255, 136, 0.2)',
                padding: '10px 20px',
                borderRadius: '25px',
                border: '1px solid rgba(0, 255, 136, 0.5)'
              }}>
                <span style={{ color: '#00ff88', fontWeight: 'bold' }}>
                  Mode IA: Quantique
                </span>
              </div>
            </div>
          </div>

          {/* Formulaire Futuriste */}
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ color: 'white', marginBottom: '20px', fontSize: '1.5rem' }}>
              📊 Données de votre projet quantique
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
              <div>
                <label style={{ color: 'rgba(255,255,255,0.8)', display: 'block', marginBottom: '5px' }}>
                  Revenus annuels (€)
                </label>
                <input
                  type="number"
                  value={userData.revenus}
                  onChange={(e) => setUserData({...userData, revenus: Number(e.target.value)})}
                  style={{
                    width: '100%',
                    padding: '12px',
                    background: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: '10px',
                    color: 'white',
                    fontSize: '16px'
                  }}
                />
              </div>
              
              <div>
                <label style={{ color: 'rgba(255,255,255,0.8)', display: 'block', marginBottom: '5px' }}>
                  Surface (m²)
                </label>
                <input
                  type="number"
                  value={userData.surface}
                  onChange={(e) => setUserData({...userData, surface: Number(e.target.value)})}
                  style={{
                    width: '100%',
                    padding: '12px',
                    background: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: '10px',
                    color: 'white',
                    fontSize: '16px'
                  }}
                />
              </div>
              
              <div>
                <label style={{ color: 'rgba(255,255,255,0.8)', display: 'block', marginBottom: '5px' }}>
                  Âge du logement (ans)
                </label>
                <input
                  type="number"
                  value={userData.ageLogement}
                  onChange={(e) => setUserData({...userData, ageLogement: Number(e.target.value)})}
                  style={{
                    width: '100%',
                    padding: '12px',
                    background: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: '10px',
                    color: 'white',
                    fontSize: '16px'
                  }}
                />
              </div>
              
              <div>
                <label style={{ color: 'rgba(255,255,255,0.8)', display: 'block', marginBottom: '5px' }}>
                  Coût des travaux (€)
                </label>
                <input
                  type="number"
                  value={userData.coutTravaux}
                  onChange={(e) => setUserData({...userData, coutTravaux: Number(e.target.value)})}
                  style={{
                    width: '100%',
                    padding: '12px',
                    background: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: '10px',
                    color: 'white',
                    fontSize: '16px'
                  }}
                />
              </div>
            </div>
            
            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <motion.button
                onClick={simulateQuantumPrediction}
                disabled={loading}
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none',
                  borderRadius: '25px',
                  padding: '15px 30px',
                  color: 'white',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  opacity: loading ? 0.7 : 1,
                  boxShadow: '0 8px 32px rgba(102, 126, 234, 0.3)'
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {loading ? '🧠 Calcul quantique...' : '🚀 Calculer mes aides quantiques'}
              </motion.button>
            </div>
          </div>

          {/* Résultats Quantiques */}
          <AnimatePresence>
            {prediction && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
              >
                {/* Statut d'éligibilité */}
                <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                  <div style={{
                    background: prediction.eligibility 
                      ? 'linear-gradient(135deg, #00ff88 0%, #00cc6a 100%)'
                      : 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
                    padding: '15px 30px',
                    borderRadius: '25px',
                    display: 'inline-block',
                    fontSize: '1.2rem',
                    fontWeight: 'bold',
                    color: 'white',
                    marginBottom: '15px'
                  }}>
                    {prediction.eligibility ? '✅ Éligible Quantique' : '❌ Non éligible'}
                  </div>
                  
                  <div style={{ fontSize: '3rem', color: '#00ff88', fontWeight: 'bold' }}>
                    {(prediction.probability * 100).toFixed(1)}%
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem' }}>
                    Probabilité d'éligibilité quantique
                  </div>
                </div>

                {/* Aides recommandées */}
                {prediction.recommendedAids.length > 0 && (
                  <div>
                    <h4 style={{ color: 'white', marginBottom: '20px', fontSize: '1.3rem' }}>
                      💰 Aides quantiques recommandées
                    </h4>
                    
                    {prediction.recommendedAids.map((aid: any, index: number) => (
                      <motion.div
                        key={aid.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        style={{
                          marginBottom: '15px',
                          padding: '20px',
                          background: 'rgba(255,255,255,0.1)',
                          borderRadius: '15px',
                          border: '1px solid rgba(255,255,255,0.2)'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div>
                            <h5 style={{ color: '#00ff88', fontSize: '1.2rem', margin: '0 0 5px 0' }}>
                              {aid.name}
                            </h5>
                            <p style={{ color: 'rgba(255,255,255,0.7)', margin: '0 0 10px 0' }}>
                              {aid.description}
                            </p>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '1.5rem', color: 'white', fontWeight: 'bold' }}>
                              {(aid.amount + (aid.quantumBoost || 0)).toLocaleString()}€
                            </div>
                            {aid.quantumBoost && (
                              <div style={{ fontSize: '0.9rem', color: '#667eea' }}>
                                +{aid.quantumBoost}€ boost quantique
                              </div>
                            )}
                            <div style={{ fontSize: '0.8rem', color: '#667eea' }}>
                              Probabilité: {(aid.probability * 100).toFixed(0)}%
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}

                    {/* Total des aides avec boost quantique */}
                    <motion.div
                      style={{
                        marginTop: '25px',
                        padding: '25px',
                        background: 'linear-gradient(135deg, #00ff88 0%, #00cc6a 100%)',
                        borderRadius: '20px',
                        textAlign: 'center'
                      }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <h5 style={{ color: 'white', fontWeight: 'bold', margin: '0 0 10px 0', fontSize: '1.2rem' }}>
                        Total des aides quantiques
                      </h5>
                      <div style={{ fontSize: '2.5rem', color: 'white', fontWeight: 'bold' }}>
                        {totalAids.toLocaleString()}€
                      </div>
                      <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1rem' }}>
                        sur {userData.coutTravaux.toLocaleString()}€ de travaux
                      </div>
                      <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem', marginTop: '5px' }}>
                        Signature quantique: {prediction.quantumSignature}
                      </div>
                    </motion.div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </HolographicUI>

      {/* Contrôles AR */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        right: '20px',
        zIndex: 20
      }}>
        <motion.button
          onClick={() => setArMode(!arMode)}
          style={{
            background: arMode 
              ? 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)'
              : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            borderRadius: '50px',
            padding: '15px 25px',
            color: 'white',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {arMode ? '🎮 Mode AR Actif' : '🥽 Activer AR'}
        </motion.button>
      </div>

      {/* Footer futuriste */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '20px',
        color: 'rgba(255,255,255,0.6)',
        fontSize: '0.9rem',
        zIndex: 20
      }}>
        <div>🚀 MySub Futuriste v4.0.0 - L'intelligence quantique européenne</div>
        <div style={{ fontSize: '0.8rem', marginTop: '5px' }}>
          IA Prédictive • Blockchain Quantique • Réalité Augmentée • WebXR
        </div>
      </div>
    </QuantumContainer>
  );
};

export default MySubFuturisteInterface;
