import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ChatBubble from './ChatBubble';
import ChatHeader from './ChatHeader';
import LoadingIndicator from './LoadingIndicator';
import { sendToWebhook } from '../services/webhookService';
import '../styles/ChatInterface.css';

const ChatInterface: React.FC = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [chatHistory, setChatHistory] = useState<Array<{
    type: 'bot' | 'user';
    message: string;
    timestamp: Date;
  }>>([
    {
      type: 'bot',
      message: '¡Hola!, soy AM, el asistente virtual de AMTAE. 🤖👋\n\nTe voy a estar guiando para que completes tu registro.\n\nSi estas listo, apretá ¡COMENCEMOS!',
      timestamp: new Date()
    }
  ]);

  const handleStartRegistration = async () => {
    setIsProcessing(true);
    setError(null);

    // Add user response to chat
    setChatHistory(prev => [...prev, {
      type: 'user',
      message: 'Comencemos',
      timestamp: new Date()
    }]);

    try {
      const response = await sendToWebhook({
        user_response: 'comencemos',
        step: 'welcome',
        timestamp: new Date().toISOString()
      });

      if (response.success) {
        setShowSuccess(true);
        setChatHistory(prev => [...prev, {
          type: 'bot',
          message: '¡Perfecto! Tu registro se ha iniciado correctamente. 🎉',
          timestamp: new Date()
        }]);
        
        // Show timestamp info
        setTimeout(() => {
          setChatHistory(prev => [...prev, {
            type: 'bot',
            message: `Tu timestamp ha sido generado: ${response.data.timestamp}`,
            timestamp: new Date()
          }]);
        }, 1000);
      }
    } catch (err: any) {
      setError(err.message || 'Hubo un error. Por favor, intenta nuevamente.');
      setChatHistory(prev => [...prev, {
        type: 'bot',
        message: '❌ Hubo un error al procesar tu solicitud. Por favor, intenta nuevamente.',
        timestamp: new Date()
      }]);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="chat-container">
      <ChatHeader />
      
      <div className="chat-content">
        <AnimatePresence>
          {chatHistory.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <ChatBubble
                type={item.type}
                message={item.message}
                timestamp={item.timestamp}
              />
            </motion.div>
          ))}
        </AnimatePresence>

        {isProcessing && <LoadingIndicator />}

        {!showSuccess && !isProcessing && (
          <motion.div
            className="action-button-container"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.5 }}
          >
            <button
              className="action-button"
              onClick={handleStartRegistration}
              disabled={isProcessing}
            >
              {isProcessing ? 'Procesando...' : 'Comencemos'}
            </button>
          </motion.div>
        )}

        {error && (
          <motion.div
            className="error-message"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {error}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ChatInterface; 