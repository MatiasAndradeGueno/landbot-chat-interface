import React from 'react';
import '../styles/ChatBubble.css';

interface ChatBubbleProps {
  type: 'bot' | 'user';
  message: string;
  timestamp: Date;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ type, message, timestamp }) => {
  return (
    <div className={`chat-bubble ${type}-bubble`}>
      <div className="bubble-avatar">
        <span className="avatar-icon">
          {type === 'bot' ? '🤖' : '👤'}
        </span>
      </div>
      <div className="bubble-content">
        <div className="bubble-message">{message}</div>
        <div className="bubble-timestamp">
          {timestamp.toLocaleTimeString('es-AR', { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </div>
      </div>
    </div>
  );
};

export default ChatBubble; 