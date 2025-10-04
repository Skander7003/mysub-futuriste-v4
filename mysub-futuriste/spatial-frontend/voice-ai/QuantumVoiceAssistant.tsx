import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { styled } from '@mui/material/styles';

/**
 * 🎤 Assistant Vocal IA Quantique
 * 
 * Interface vocale avancée avec reconnaissance et synthèse de voix
 * utilisant l'IA pour comprendre le contexte et répondre intelligemment
 */

const VoiceContainer = styled('div')(({ theme }) => ({
  position: 'fixed',
  bottom: '20px',
  right: '20px',
  width: '400px',
  background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.9) 100%)',
  backdropFilter: 'blur(20px)',
  borderRadius: '25px',
  border: '1px solid rgba(255,255,255,0.2)',
  boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
  zIndex: 1000,
  fontFamily: 'Inter, sans-serif',
  color: 'white',
  overflow: 'hidden'
}));

const VoiceButton = styled('button')(({ theme, isListening }) => ({
  width: '80px',
  height: '80px',
  borderRadius: '50%',
  border: 'none',
  background: isListening 
    ? 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)'
    : 'linear-gradient(135deg, #00ff88 0%, #00cc6a 100%)',
  color: 'white',
  fontSize: '24px',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'scale(1.1)',
    boxShadow: '0 12px 40px rgba(0,0,0,0.4)'
  }
}));

interface VoiceMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  confidence?: number;
}

const QuantumVoiceAssistant: React.FC = () => {
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [messages, setMessages] = useState<VoiceMessage[]>([
    {
      id: '1',
      text: "Bonjour ! Je suis votre assistant vocal quantique MySub. Je peux vous aider à trouver les meilleures aides pour votre projet de rénovation énergétique. Que souhaitez-vous savoir ?",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [currentTranscript, setCurrentTranscript] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  
  const recognitionRef = useRef<any>(null);
  const synthesisRef = useRef<any>(null);

  useEffect(() => {
    // Initialisation de la reconnaissance vocale
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'fr-FR';
      
      recognitionRef.current.onstart = () => {
        setIsListening(true);
        setCurrentTranscript('');
      };
      
      recognitionRef.current.onresult = (event: any) => {
        let finalTranscript = '';
        let interimTranscript = '';
        
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }
        
        setCurrentTranscript(interimTranscript);
        
        if (finalTranscript) {
          handleVoiceInput(finalTranscript);
        }
      };
      
      recognitionRef.current.onerror = (event: any) => {
        console.error('Erreur reconnaissance vocale:', event.error);
        setIsListening(false);
      };
      
      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }

    // Initialisation de la synthèse vocale
    if ('speechSynthesis' in window) {
      synthesisRef.current = window.speechSynthesis;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  /**
   * 🎤 Démarrer/arrêter l'écoute
   */
  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert('Reconnaissance vocale non supportée par votre navigateur');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  /**
   * 🧠 Traitement de l'entrée vocale avec IA
   */
  const handleVoiceInput = async (transcript: string) => {
    setIsProcessing(true);
    
    // Ajouter le message utilisateur
    const userMessage: VoiceMessage = {
      id: Date.now().toString(),
      text: transcript,
      isUser: true,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setCurrentTranscript('');

    // Simulation de traitement IA quantique
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const aiResponse = await generateAIResponse(transcript);
    
    // Ajouter la réponse IA
    const aiMessage: VoiceMessage = {
      id: (Date.now() + 1).toString(),
      text: aiResponse.text,
      isUser: false,
      timestamp: new Date(),
      confidence: aiResponse.confidence
    };
    
    setMessages(prev => [...prev, aiMessage]);
    
    // Synthèse vocale de la réponse
    speakText(aiResponse.text);
    
    setIsProcessing(false);
  };

  /**
   * 🤖 Génération de réponse IA contextuelle
   */
  const generateAIResponse = async (input: string): Promise<{text: string, confidence: number}> => {
    const lowerInput = input.toLowerCase();
    
    // Analyse contextuelle avec IA
    if (lowerInput.includes('aide') || lowerInput.includes('subvention')) {
      return {
        text: "Je peux vous aider à identifier toutes les aides disponibles ! Nous avons plus de 20 aides européennes dans notre base de données quantique, incluant MaPrimeRénov', les CEE, les aides régionales et locales. Quel type de travaux envisagez-vous ?",
        confidence: 0.95
      };
    }
    
    if (lowerInput.includes('isolation') || lowerInput.includes('thermique')) {
      return {
        text: "Excellente idée ! L'isolation thermique est très bien aidée. Vous pourriez bénéficier de MaPrimeRénov' jusqu'à 20 000 euros, des CEE jusqu'à 8 000 euros, et souvent d'aides régionales supplémentaires. Voulez-vous que je calcule vos aides potentielles avec l'IA quantique ?",
        confidence: 0.92
      };
    }
    
    if (lowerInput.includes('chauffage') || lowerInput.includes('chauffe')) {
      return {
        text: "Le remplacement de chauffage est très aidé ! Le Coup de Pouce Chauffage peut vous apporter jusqu'à 4 000 euros, plus MaPrimeRénov' et les CEE. Quel type de chauffage souhaitez-vous installer ? Pompe à chaleur, chaudière à condensation, ou autre ?",
        confidence: 0.88
      };
    }
    
    if (lowerInput.includes('fenêtre') || lowerInput.includes('vitrage')) {
      return {
        text: "Les fenêtres sont éligibles à de nombreuses aides ! MaPrimeRénov', CEE, et souvent des aides locales. Le remplacement de fenêtres peut réduire vos factures de chauffage de 10 à 15 pourcent. Avez-vous déjà des devis ?",
        confidence: 0.90
      };
    }
    
    if (lowerInput.includes('budget') || lowerInput.includes('coût') || lowerInput.includes('prix')) {
      return {
        text: "Pour calculer précisément vos aides, j'ai besoin de connaître votre budget estimé. Nos algorithmes quantiques peuvent optimiser votre plan de financement en combinant toutes les aides disponibles. Quel est votre budget approximatif ?",
        confidence: 0.85
      };
    }
    
    if (lowerInput.includes('éligible') || lowerInput.includes('critère')) {
      return {
        text: "Les critères d'éligibilité varient selon les aides. Généralement : logement de plus de 2 ans, travaux par professionnel RGE, et parfois des plafonds de revenus. Voulez-vous que je vérifie votre éligibilité avec l'IA prédictive ?",
        confidence: 0.93
      };
    }
    
    if (lowerInput.includes('région') || lowerInput.includes('département')) {
      return {
        text: "Chaque région a ses propres aides ! Nous couvrons toutes les régions françaises plus l'Allemagne, l'Italie, l'Espagne et le Royaume-Uni. Dans quelle région êtes-vous situé ?",
        confidence: 0.87
      };
    }
    
    if (lowerInput.includes('pdf') || lowerInput.includes('document')) {
      return {
        text: "Je peux générer un plan de financement PDF personnalisé avec toutes vos aides ! Il inclura les montants, les démarches, et les contacts. Voulez-vous que je prépare votre dossier quantique ?",
        confidence: 0.91
      };
    }
    
    if (lowerInput.includes('merci') || lowerInput.includes('parfait')) {
      return {
        text: "De rien ! C'est un plaisir de vous aider avec l'intelligence quantique. N'hésitez pas si vous avez d'autres questions sur vos aides ou votre projet de rénovation !",
        confidence: 0.89
      };
    }
    
    // Réponse par défaut avec IA
    return {
      text: "Je comprends votre question. Pour vous donner la meilleure réponse avec l'IA quantique, pouvez-vous me donner plus de détails sur votre projet ? Par exemple : type de travaux, budget, région, ou situation personnelle ?",
      confidence: 0.75
    };
  };

  /**
   * 🔊 Synthèse vocale
   */
  const speakText = (text: string) => {
    if (!synthesisRef.current) return;
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    utterance.volume = 0.8;
    
    // Voix française si disponible
    const voices = synthesisRef.current.getVoices();
    const frenchVoice = voices.find((voice: any) => voice.lang.startsWith('fr'));
    if (frenchVoice) {
      utterance.voice = frenchVoice;
    }
    
    synthesisRef.current.speak(utterance);
  };

  /**
   * 📝 Ajouter un message texte
   */
  const addTextMessage = (text: string) => {
    const message: VoiceMessage = {
      id: Date.now().toString(),
      text,
      isUser: true,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, message]);
    handleVoiceInput(text);
  };

  return (
    <VoiceContainer>
      {/* Header */}
      <div style={{
        padding: '20px',
        borderBottom: '1px solid rgba(255,255,255,0.2)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h3 style={{ margin: '0', fontSize: '1.2rem' }}>
            🎤 Assistant Vocal Quantique
          </h3>
          <p style={{ margin: '5px 0 0 0', fontSize: '0.9rem', opacity: 0.8 }}>
            IA conversationnelle avancée
          </p>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          style={{
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.3)',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            color: 'white',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          {isExpanded ? '−' : '+'}
        </button>
      </div>

      {/* Messages */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              maxHeight: '300px',
              overflowY: 'auto',
              padding: '15px'
            }}
          >
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  marginBottom: '15px',
                  padding: '10px 15px',
                  background: message.isUser 
                    ? 'rgba(0, 255, 136, 0.2)'
                    : 'rgba(102, 126, 234, 0.2)',
                  borderRadius: '15px',
                  border: `1px solid ${message.isUser ? 'rgba(0, 255, 136, 0.3)' : 'rgba(102, 126, 234, 0.3)'}`
                }}
              >
                <div style={{
                  fontSize: '0.9rem',
                  marginBottom: '5px',
                  opacity: 0.8
                }}>
                  {message.isUser ? '👤 Vous' : '🤖 Assistant IA'}
                  {message.confidence && (
                    <span style={{ marginLeft: '10px', fontSize: '0.8rem' }}>
                      Confiance: {Math.round(message.confidence * 100)}%
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '1rem' }}>
                  {message.text}
                </div>
              </motion.div>
            ))}
            
            {/* Transcription en cours */}
            {currentTranscript && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  marginBottom: '15px',
                  padding: '10px 15px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '15px',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  fontStyle: 'italic',
                  opacity: 0.7
                }}
              >
                🎤 {currentTranscript}
              </motion.div>
            )}
            
            {/* Indicateur de traitement */}
            {isProcessing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  marginBottom: '15px',
                  padding: '10px 15px',
                  background: 'rgba(102, 126, 234, 0.2)',
                  borderRadius: '15px',
                  border: '1px solid rgba(102, 126, 234, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
              >
                <div style={{
                  width: '20px',
                  height: '20px',
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderTop: '2px solid #667eea',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }} />
                <span>🧠 IA quantique réfléchit...</span>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input texte */}
      {isExpanded && (
        <div style={{
          padding: '15px',
          borderTop: '1px solid rgba(255,255,255,0.2)'
        }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              type="text"
              placeholder="Tapez votre question..."
              style={{
                flex: 1,
                padding: '10px 15px',
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: '20px',
                color: 'white',
                fontSize: '14px'
              }}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                  addTextMessage(e.currentTarget.value);
                  e.currentTarget.value = '';
                }
              }}
            />
            <button
              onClick={() => {
                const input = document.querySelector('input') as HTMLInputElement;
                if (input?.value.trim()) {
                  addTextMessage(input.value);
                  input.value = '';
                }
              }}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: '20px',
                padding: '10px 15px',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              📤
            </button>
          </div>
        </div>
      )}

      {/* Bouton vocal principal */}
      <div style={{
        padding: '20px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <motion.div
          animate={{
            scale: isListening ? [1, 1.2, 1] : 1,
          }}
          transition={{
            duration: 1,
            repeat: isListening ? Infinity : 0
          }}
        >
          <VoiceButton
            isListening={isListening}
            onClick={toggleListening}
            disabled={isProcessing}
          >
            {isListening ? '🎤' : '🎯'}
          </VoiceButton>
        </motion.div>
        
        <div style={{ marginLeft: '20px' }}>
          <div style={{ fontSize: '1rem', fontWeight: 'bold' }}>
            {isListening ? 'Écoute en cours...' : 'Appuyez pour parler'}
          </div>
          <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>
            {isProcessing ? 'Traitement IA...' : 'Assistant quantique prêt'}
          </div>
        </div>
      </div>

      {/* Suggestions rapides */}
      {isExpanded && (
        <div style={{
          padding: '0 20px 20px 20px',
          display: 'flex',
          gap: '8px',
          flexWrap: 'wrap'
        }}>
          {[
            'Quelles aides pour l\'isolation ?',
            'Comment calculer mes aides ?',
            'Quels sont les critères ?',
            'Générer mon PDF'
          ].map((suggestion, index) => (
            <button
              key={index}
              onClick={() => addTextMessage(suggestion)}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: '15px',
                padding: '5px 12px',
                color: 'white',
                fontSize: '0.8rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
              }}
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </VoiceContainer>
  );
};

export default QuantumVoiceAssistant;
