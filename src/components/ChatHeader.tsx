import React from 'react';
import '../styles/ChatHeader.css';

const ChatHeader: React.FC = () => {
  return (
    <div className="chat-header">
      <div className="logo">
        <span className="logo-text">m</span>
      </div>
      <div className="header-text">
        <h1>Mundo AMTAE</h1>
        <p>Completá tu registro</p>
      </div>
    </div>
  );
};

export default ChatHeader; 